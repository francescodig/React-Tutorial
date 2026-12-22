import products from '../../src/products.json';

// Limiti di lunghezza dei campi (in caratteri)
const LIMITS = { name: 100, email: 254, phone: 25, message: 2000 };
// Dimensione massima del corpo della richiesta (byte)
const MAX_BODY_BYTES = 10_000;

const EMAIL_RE = /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[a-z]{2,}$/i;
const PHONE_RE = /^\+?[0-9\s().-]{6,25}$/;

// Titolo del messaggio in base alla sezione del sito da cui arriva la richiesta su misura
const CUSTOM_TITLES = {
  default: '💡 <b>NUOVA PROPOSTA PERSONALIZZATA</b>',
  amigurumi: '🧶 <b>NUOVA RICHIESTA AMIGURUMI</b>',
};

const GENERIC_ERROR = 'Invio non riuscito. Riprova tra qualche minuto o scrivici a info@actjtude.com.';

function fail(error, status = 400) {
  return Response.json({ success: false, error }, { status });
}

// Telegram (parse_mode HTML) richiede l'escape solo di &, < e >
function escapeHtml(value) {
  return String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function clean(value) {
  return typeof value === 'string' ? value.trim() : '';
}

function validate(body) {
  const type = body.type === 'custom' ? 'custom' : body.type === 'order' ? 'order' : null;
  if (!type) return { error: 'Tipo di richiesta non valido.' };

  const name = clean(body.name);
  const email = clean(body.email);
  const phone = clean(body.phone);
  const message = clean(body.message);

  if (name.length < 2 || name.length > LIMITS.name) {
    return { error: 'Inserisci un nome valido (massimo 100 caratteri).' };
  }
  if (email.length > LIMITS.email || !EMAIL_RE.test(email)) {
    return { error: 'Inserisci un indirizzo email valido.' };
  }
  if (phone && (phone.length > LIMITS.phone || !PHONE_RE.test(phone))) {
    return { error: 'Inserisci un numero di telefono valido.' };
  }
  if (message.length > LIMITS.message) {
    return { error: 'Il messaggio è troppo lungo (massimo 2000 caratteri).' };
  }
  if (type === 'custom' && message.length < 10) {
    return { error: 'Descrivi la tua idea in almeno qualche parola.' };
  }

  const topic = body.topic === 'amigurumi' ? 'amigurumi' : 'default';

  let product = null;
  if (type === 'order') {
    // Nome e prezzo vengono letti dal catalogo lato server, mai dal browser
    product = products.find((p) => p.id === Number(body.productId));
    if (!product) return { error: 'Prodotto non trovato.' };
  }

  return { data: { type, name, email, phone, message, product, topic } };
}

async function verifyTurnstile(secret, token, ip) {
  if (!token || typeof token !== 'string') return false;
  const form = new FormData();
  form.append('secret', secret);
  form.append('response', token);
  if (ip) form.append('remoteip', ip);

  const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
    method: 'POST',
    body: form,
  });
  const outcome = await res.json();
  return outcome.success === true;
}

function buildMessage({ type, name, email, phone, message, product, topic }) {
  const e = escapeHtml;
  if (type === 'custom') {
    return (
      `${CUSTOM_TITLES[topic]}\n\n` +
      `<b>Cliente:</b> ${e(name)}\n` +
      `<b>Email:</b> ${e(email)}\n` +
      `<b>Telefono:</b> ${e(phone || 'Non indicato')}\n` +
      `<b>Descrizione dell'idea:</b>\n${e(message)}`
    );
  }
  return (
    `🛍️ <b>NUOVO ORDINE DA CATALOGO</b>\n\n` +
    `<b>Prodotto:</b> ${e(product.name)} (${e(product.price)})\n` +
    `<b>Cliente:</b> ${e(name)}\n` +
    `<b>Email:</b> ${e(email)}\n` +
    `<b>Telefono:</b> ${e(phone || 'Non indicato')}\n` +
    `<b>Messaggio:</b> ${e(message || 'Nessuna nota')}`
  );
}

export async function onRequestPost(context) {
  const { request, env } = context;

  try {
    const { TELEGRAM_BOT_TOKEN, TELEGRAM_CHAT_ID, TURNSTILE_SECRET_KEY } = env || {};
    if (!TELEGRAM_BOT_TOKEN || !TELEGRAM_CHAT_ID) {
      console.error('send-order: variabili Telegram mancanti');
      return fail(GENERIC_ERROR, 500);
    }

    // 1. Accetta solo richieste provenienti dal sito stesso
    const origin = request.headers.get('Origin');
    if (!origin || origin !== new URL(request.url).origin) {
      return fail('Richiesta non consentita.', 403);
    }

    // 2. Solo JSON, con dimensione limitata
    if (!(request.headers.get('Content-Type') || '').includes('application/json')) {
      return fail('Formato della richiesta non valido.', 415);
    }
    const raw = await request.text();
    if (raw.length > MAX_BODY_BYTES) {
      return fail('Richiesta troppo grande.', 413);
    }

    let body;
    try {
      body = JSON.parse(raw);
    } catch {
      return fail('Formato della richiesta non valido.');
    }
    if (!body || typeof body !== 'object') {
      return fail('Formato della richiesta non valido.');
    }

    // 3. Campo trappola: le persone non lo vedono, i bot spesso lo compilano
    if (clean(body.website)) {
      return Response.json({ success: true });
    }

    // 4. Verifica anti-bot Cloudflare Turnstile (attiva quando la chiave segreta è configurata)
    if (TURNSTILE_SECRET_KEY) {
      const ip = request.headers.get('CF-Connecting-IP');
      const human = await verifyTurnstile(TURNSTILE_SECRET_KEY, body.turnstileToken, ip);
      if (!human) {
        return fail('Verifica anti-spam non superata. Ricarica la pagina e riprova.', 403);
      }
    } else {
      console.warn('send-order: TURNSTILE_SECRET_KEY non configurata, verifica anti-bot disattivata');
    }

    // 5. Validazione dei campi
    const { data, error } = validate(body);
    if (error) return fail(error);

    // 6. Invio a Telegram
    const response = await fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: TELEGRAM_CHAT_ID,
        text: buildMessage(data),
        parse_mode: 'HTML',
        disable_web_page_preview: true,
      }),
    });

    if (!response.ok) {
      const detail = await response.text();
      console.error('send-order: errore Telegram', response.status, detail);
      return fail(GENERIC_ERROR, 502);
    }

    return Response.json({ success: true });
  } catch (err) {
    console.error('send-order: errore interno', err);
    return fail(GENERIC_ERROR, 500);
  }
}
