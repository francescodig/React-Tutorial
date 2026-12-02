/** Invia una richiesta all'endpoint e restituisce { ok, error }. */
export async function sendRequest(payload) {
  try {
    const response = await fetch('/api/send-order', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const text = await response.text();
    let data = {};
    try {
      data = text ? JSON.parse(text) : {};
    } catch {
      data = {};
    }
    if (response.ok && data.success) return { ok: true };
    return { ok: false, error: data.error || 'Invio non riuscito. Riprova più tardi.' };
  } catch {
    return { ok: false, error: 'Connessione non riuscita. Controlla la rete e riprova.' };
  }
}
