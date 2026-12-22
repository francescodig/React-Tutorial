import { useState } from 'react';
import useModal from '../hooks/useModal';
import Turnstile from './Turnstile';
import { turnstileEnabled } from '../lib/turnstile';
import { PrivacyNotice, Honeypot } from './FormExtras';
import { sendRequest } from '../lib/sendRequest';

/**
 * Form per le richieste su misura, usato dal catalogo e dalla pagina Amigurumi.
 * `topic` dice al server da quale sezione arriva la richiesta.
 */
export default function CustomRequestModal({
  onClose,
  topic,
  label = 'Progetto Personalizzato',
  placeholder = "Descrivi la forma, i colori, le dimensioni o l'ispirazione...",
}) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    idea: '',
    website: '',
  });
  const [status, setStatus] = useState({ loading: false, success: false, error: null });
  const [turnstileToken, setTurnstileToken] = useState('');
  const dialogRef = useModal(onClose);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Invio della richiesta personalizzata
  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ loading: true, success: false, error: null });

    const result = await sendRequest({
      type: 'custom',
      topic,
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      message: formData.idea,
      website: formData.website,
      turnstileToken,
    });

    if (result.ok) {
      setStatus({ loading: false, success: true, error: null });
    } else {
      setStatus({ loading: false, success: false, error: result.error });
    }
  };

  const closeModal = onClose;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-carbone/60 backdrop-blur-sm animate-fade-in"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeModal();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="custom-modal-title"
        tabIndex={-1}
        className="focus:outline-none max-h-[90vh] overflow-y-auto bg-calce border border-sabbia p-8 sm:p-10 max-w-lg w-full shadow-2xl relative text-left">
        
        {/* Tasto chiusura */}
        <button
          onClick={closeModal}
          className="absolute top-4 right-4 text-tortora hover:text-carbone text-xl p-2 transition-colors"
          aria-label="Chiudi modale"
        >
          ✕
        </button>

        <span className="text-[10px] uppercase tracking-[0.3em] text-tortora font-medium block mb-2">
          {label}
        </span>
        <h3 id="custom-modal-title" className="font-display text-2xl font-normal uppercase tracking-wide text-carbone mb-6">
          Raccontami la tua idea
        </h3>

        {status.success ? (
          <div className="text-center py-8 space-y-4">
            <p className="text-sm text-carbone font-medium">
              ✨ Messaggio inviato con successo!
            </p>
            <p className="text-xs text-moka leading-relaxed">
              Grazie per aver condiviso la tua visione. Ti risponderò al più presto per valutare insieme la fattibilità del progetto.
            </p>
            <button
              onClick={closeModal}
              className="mt-4 border border-carbone text-carbone px-6 py-2 text-xs uppercase tracking-widest font-medium hover:bg-carbone hover:text-calce transition-all"
            >
              Chiudi
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="custom-name" className="block text-[10px] uppercase tracking-widest text-tortora mb-1 font-medium">
                Nome e Cognome *
              </label>
              <input
                type="text"
                id="custom-name"
                name="name"
                required
                maxLength={100}
                autoComplete="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Il tuo nome"
                className="w-full bg-calce border border-sabbia px-3 py-2 text-sm text-carbone focus:outline-none focus:border-carbone transition-colors"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="custom-email" className="block text-[10px] uppercase tracking-widest text-tortora mb-1 font-medium">
                  Email *
                </label>
                <input
                  type="email"
                  id="custom-email"
                  name="email"
                  required
                  maxLength={254}
                  autoComplete="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="nome@email.com"
                  className="w-full bg-calce border border-sabbia px-3 py-2 text-sm text-carbone focus:outline-none focus:border-carbone transition-colors"
                />
              </div>
              <div>
                <label htmlFor="custom-phone" className="block text-[10px] uppercase tracking-widest text-tortora mb-1 font-medium">
                  Telefono
                </label>
                <input
                  type="tel"
                  id="custom-phone"
                  name="phone"
                  maxLength={25}
                  autoComplete="tel"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+39 ..."
                  className="w-full bg-calce border border-sabbia px-3 py-2 text-sm text-carbone focus:outline-none focus:border-carbone transition-colors"
                />
              </div>
            </div>

            <div>
              <label htmlFor="custom-idea" className="block text-[10px] uppercase tracking-widest text-tortora mb-1 font-medium">
                Descrizione del Progetto *
              </label>
              <textarea
                id="custom-idea"
                name="idea"
                required
                rows={4}
                minLength={10}
                maxLength={2000}
                value={formData.idea}
                onChange={handleChange}
                placeholder={placeholder}
                className="w-full bg-calce border border-sabbia px-3 py-2 text-sm text-carbone focus:outline-none focus:border-carbone transition-colors resize-none"
              />
            </div>

            <Honeypot value={formData.website} onChange={handleChange} />
            <Turnstile onToken={setTurnstileToken} />

            {status.error && (
              <p role="alert" className="text-xs text-red-600 font-light">
                ⚠️ {status.error}
              </p>
            )}

            <div className="pt-2 flex justify-end gap-3">
              <button
                type="button"
                onClick={closeModal}
                className="px-5 py-2.5 text-xs uppercase tracking-widest text-tortora hover:text-carbone transition-colors"
              >
                Annulla
              </button>
              <button
                type="submit"
                disabled={status.loading || (turnstileEnabled && !turnstileToken)}
                className="border border-carbone text-carbone px-6 py-2.5 text-xs uppercase tracking-[0.2em] font-medium hover:bg-carbone hover:text-calce transition-all disabled:opacity-50"
              >
                {status.loading ? 'Invio in corso...' : 'Invia Idea'}
              </button>
            </div>
            <PrivacyNotice />
          </form>
        )}

      </div>
    </div>
  );
}
