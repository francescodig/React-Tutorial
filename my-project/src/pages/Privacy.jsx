import { useEffect } from 'react';

// ⚠️ Da completare con i dati reali del titolare prima della pubblicazione
const TITOLARE = {
  nome: '[NOME E COGNOME DEL TITOLARE]',
  indirizzo: '[INDIRIZZO COMPLETO]',
  email: 'info@actjtude.com',
};
const ULTIMO_AGGIORNAMENTO = '2 dicembre 2026';

function Section({ title, children }) {
  return (
    <section className="space-y-3">
      <h2 className="font-display text-xl sm:text-2xl uppercase tracking-wide text-carbone">{title}</h2>
      <div className="space-y-3 text-moka text-sm sm:text-base leading-relaxed font-light">{children}</div>
    </section>
  );
}

export default function Privacy() {
  useEffect(() => {
    document.title = 'Privacy Policy | Actjtude';
    return () => {
      document.title = 'Actjtude';
    };
  }, []);

  return (
    <div className="bg-calce text-carbone antialiased py-16 md:py-24 px-6 lg:px-12">
      <article className="max-w-3xl mx-auto space-y-10">
        <header className="space-y-3">
          <span className="text-xs uppercase tracking-[0.25em] text-tortora font-medium">
            Informativa ai sensi dell'art. 13 del Regolamento UE 2016/679 (GDPR)
          </span>
          <h1 className="font-display text-4xl sm:text-5xl uppercase tracking-wide">Privacy Policy</h1>
          <p className="text-xs text-tortora">Ultimo aggiornamento: {ULTIMO_AGGIORNAMENTO}</p>
        </header>

        <Section title="1. Titolare del trattamento">
          <p>
            Il titolare del trattamento dei dati è {TITOLARE.nome}, {TITOLARE.indirizzo}, che opera con il
            marchio Actjtude. Per qualsiasi domanda sui tuoi dati puoi scrivere a{' '}
            <a href={`mailto:${TITOLARE.email}`} className="underline hover:text-carbone">
              {TITOLARE.email}
            </a>
            .
          </p>
        </Section>

        <Section title="2. Quali dati raccogliamo">
          <p>Raccogliamo solo i dati che ci invii tramite i moduli del sito:</p>
          <ul className="list-disc pl-5 space-y-1">
            <li>
              <strong className="font-medium">Richiesta di un prodotto:</strong> nome e cognome, email, telefono
              (facoltativo), note e il prodotto scelto.
            </li>
            <li>
              <strong className="font-medium">Richiesta personalizzata:</strong> nome e cognome, email, telefono
              (facoltativo) e la descrizione della tua idea.
            </li>
            <li>
              <strong className="font-medium">Dati tecnici:</strong> indirizzo IP e informazioni sul browser,
              trattati dal fornitore di hosting per far funzionare il sito e proteggerlo da spam e attacchi.
            </li>
          </ul>
          <p>Non chiediamo dati di pagamento sul sito e non raccogliamo categorie particolari di dati.</p>
        </Section>

        <Section title="3. Perché li usiamo e su quale base">
          <ul className="list-disc pl-5 space-y-1">
            <li>
              Rispondere alla tua richiesta, preparare un preventivo e gestire l'ordine. Base giuridica: esecuzione
              di misure precontrattuali e del contratto richiesti da te (art. 6.1.b GDPR).
            </li>
            <li>
              Adempiere agli obblighi fiscali e contabili in caso di vendita. Base giuridica: obbligo di legge (art.
              6.1.c GDPR).
            </li>
            <li>
              Proteggere il sito da spam e abusi. Base giuridica: legittimo interesse del titolare (art. 6.1.f GDPR).
            </li>
          </ul>
          <p>
            Il conferimento di nome ed email è necessario per rispondere alla richiesta. Senza questi dati non
            possiamo ricontattarti. Non usiamo i tuoi dati per newsletter o pubblicità e non li vendiamo a nessuno.
          </p>
        </Section>

        <Section title="4. A chi vengono comunicati">
          <p>I dati sono trattati dal titolare e da questi fornitori, che agiscono come responsabili del trattamento:</p>
          <ul className="list-disc pl-5 space-y-1">
            <li>
              <strong className="font-medium">Cloudflare, Inc.</strong> (USA): hosting del sito, invio dei moduli e
              verifica anti-spam Turnstile.
            </li>
            <li>
              <strong className="font-medium">Telegram</strong>: servizio di messaggistica con cui il titolare riceve
              la notifica delle richieste inviate dal sito.
            </li>
          </ul>
          <p>
            Se acquisti un prodotto, i dati necessari alla spedizione sono comunicati al corriere, e quelli fiscali al
            consulente contabile.
          </p>
        </Section>

        <Section title="5. Trasferimenti fuori dall'Unione Europea">
          <p>
            Alcuni fornitori possono trattare i dati su server fuori dall'Unione Europea. Cloudflare aderisce
            all'EU-US Data Privacy Framework. Per gli altri trasferimenti si applicano le Clausole Contrattuali Standard
            approvate dalla Commissione Europea, o le altre garanzie previste dagli artt. 44-49 GDPR.
          </p>
        </Section>

        <Section title="6. Per quanto tempo li conserviamo">
          <ul className="list-disc pl-5 space-y-1">
            <li>Richieste che non diventano un ordine: al massimo 12 mesi dall'ultimo contatto.</li>
            <li>Dati legati a un acquisto: 10 anni, come previsto dalla normativa fiscale.</li>
            <li>Dati tecnici di sicurezza: per il tempo previsto dai fornitori, di norma pochi giorni.</li>
          </ul>
        </Section>

        <Section title="7. Cookie">
          <p>
            Il sito non usa cookie di profilazione né strumenti di statistica o pubblicità. Possono essere usati solo
            strumenti tecnici strettamente necessari alla sicurezza, come la verifica anti-spam di Cloudflare Turnstile,
            per i quali non serve il consenso. I font sono ospitati direttamente sul sito, senza collegamenti a servizi
            esterni.
          </p>
          <p>
            Il link al profilo Instagram porta a un sito esterno, che applica la propria informativa privacy.
          </p>
        </Section>

        <Section title="8. I tuoi diritti">
          <p>In ogni momento puoi chiedere al titolare, scrivendo a {TITOLARE.email}:</p>
          <ul className="list-disc pl-5 space-y-1">
            <li>l'accesso ai tuoi dati e una copia degli stessi;</li>
            <li>la rettifica dei dati inesatti o la loro cancellazione;</li>
            <li>la limitazione del trattamento o la portabilità dei dati;</li>
            <li>di opporti al trattamento basato sul legittimo interesse.</li>
          </ul>
          <p>
            Rispondiamo entro 30 giorni. Hai anche il diritto di presentare reclamo al Garante per la protezione dei
            dati personali (
            <a
              href="https://www.garanteprivacy.it"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-carbone"
            >
              www.garanteprivacy.it
            </a>
            ).
          </p>
        </Section>

        <Section title="9. Modifiche">
          <p>
            Questa informativa può essere aggiornata. La data dell'ultima modifica è indicata in cima alla pagina.
          </p>
        </Section>
      </article>
    </div>
  );
}
