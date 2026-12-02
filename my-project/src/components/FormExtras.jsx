import { Link } from 'react-router-dom';

/** Informativa breve da mostrare sotto i form (art. 13 GDPR). */
export function PrivacyNotice({ className = '' }) {
  return (
    <p className={`text-[11px] leading-relaxed text-gray-500 ${className}`}>
      Inviando la richiesta, i dati inseriti saranno usati solo per rispondere e gestire il tuo ordine,
      come descritto nella{' '}
      <Link to="/privacy" target="_blank" className="underline hover:text-gray-900">
        Privacy Policy
      </Link>
      .
    </p>
  );
}

/** Campo trappola invisibile: le persone non lo vedono, i bot spesso lo compilano. */
export function Honeypot({ value, onChange }) {
  return (
    <div aria-hidden="true" style={{ position: 'absolute', left: '-10000px', width: 1, height: 1, overflow: 'hidden' }}>
      <label htmlFor="website">Lascia vuoto questo campo</label>
      <input id="website" type="text" name="website" tabIndex={-1} autoComplete="off" value={value} onChange={onChange} />
    </div>
  );
}
