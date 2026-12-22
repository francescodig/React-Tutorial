import { useState } from 'react';
import useModal from '../hooks/useModal';
import Turnstile from './Turnstile';
import { turnstileEnabled } from '../lib/turnstile';
import { PrivacyNotice, Honeypot } from './FormExtras';
import { sendRequest } from '../lib/sendRequest';

export default function ProductModal({ product, onClose }) {
  // Gli hook devono essere chiamati sempre, prima di qualsiasi return
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showForm, setShowForm] = useState(false);
  const [status, setStatus] = useState('idle'); // 'idle' | 'submitting' | 'success' | 'error'
  const [errorMessage, setErrorMessage] = useState('');
  const [turnstileToken, setTurnstileToken] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
    website: '',
  });
  const dialogRef = useModal(onClose);

  if (!product) return null;

  const images = product.images || (product.image ? [product.image] : []);

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? images.length - 1 : prevIndex - 1
    );
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('submitting');
    setErrorMessage('');

    // Si invia solo l'id: nome e prezzo vengono letti dal catalogo lato server
    const result = await sendRequest({
      type: 'order',
      productId: product.id,
      ...formData,
      turnstileToken,
    });

    if (result.ok) {
      setStatus('success');
    } else {
      setErrorMessage(result.error);
      setStatus('error');
    }
  };

  const titleId = `product-modal-title-${product.id}`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/50 backdrop-blur-sm animate-fade-in"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      {/* Contenitore Modale con max-h-[90vh] per evitare uscite dallo schermo su mobile */}
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        className="focus:outline-none bg-white rounded-2xl shadow-2xl max-w-3xl w-full relative overflow-hidden flex flex-col md:flex-row max-h-[90vh] md:max-h-[600px]">
        
        {/* Pulsante Chiudi - z-30 per restare sempre in primo piano */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 z-30 bg-white/90 backdrop-blur-md rounded-full p-2 text-gray-600 hover:text-black shadow-md transition-all"
          aria-label="Chiudi finestra"
        >
          ✕
        </button>

        {/* SEZIONE GALLERY (Sopra su mobile, Sinistra su desktop) */}
        {/* aspect-square su mobile evita il taglio rettangolare stretto */}
        <div className="w-full md:w-1/2 aspect-square sm:aspect-[4/3] md:aspect-auto relative overflow-hidden shrink-0 group bg-gray-100">
          {images.length > 0 ? (
            <>
              <img
                src={images[currentIndex]}
                alt={`${product.name} - Vista ${currentIndex + 1}`}
                className="w-full h-full object-cover object-center transition-all duration-500 ease-in-out"
              />

              {images.length > 1 && (
                <>
                  <button
                    onClick={prevSlide}
                    className="absolute left-3 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-gray-800 p-2 rounded-full shadow-md z-10 transition-colors"
                    aria-label="Foto precedente"
                  >
                    ❮
                  </button>
                  <button
                    onClick={nextSlide}
                    className="absolute right-3 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-gray-800 p-2 rounded-full shadow-md z-10 transition-colors"
                    aria-label="Foto successiva"
                  >
                    ❯
                  </button>

                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2 z-10">
                    {images.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentIndex(index)}
                        className={`w-2 h-2 rounded-full transition-all ${
                          index === currentIndex
                            ? 'bg-white scale-125'
                            : 'bg-white/50 hover:bg-white/85'
                        }`}
                        aria-label={`Vai alla foto ${index + 1}`}
                      />
                    ))}
                  </div>
                </>
              )}
            </>
          ) : (
            <div className="w-full h-full bg-gray-200 flex items-center justify-center text-gray-400">
              Nessuna immagine disponibile
            </div>
          )}
        </div>

        {/* SEZIONE DETTAGLI / FORM (Sotto su mobile, Destra su desktop) */}
        {/* overflow-y-auto permette lo scroll se il contenuto supera l'altezza disponibile */}
        <div className="w-full md:w-1/2 p-6 sm:p-8 flex flex-col justify-between overflow-y-auto">
          {status === 'success' ? (
            <div className="my-auto text-center space-y-4 py-6">
              <div className="w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto text-2xl font-bold">
                ✓
              </div>
              <h3 id={titleId} className="text-2xl font-serif text-gray-900">Richiesta Inviata!</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Grazie per il tuo interesse. Ti risponderemo il prima possibile all'indirizzo email indicato.
              </p>
              <button
                onClick={onClose}
                className="mt-6 w-full bg-gray-900 text-white py-3 rounded-md font-medium text-sm hover:bg-gray-800 transition-colors shadow-md"
              >
                Chiudi
              </button>
            </div>
          ) : showForm ? (
            <div className="flex flex-col h-full justify-between">
              <div>
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="text-xs uppercase tracking-widest text-gray-400 hover:text-gray-900 mb-4 transition-colors flex items-center gap-1 font-medium"
                >
                  ← Torna ai dettagli
                </button>

                <h3 id={titleId} className="text-2xl font-serif text-gray-900 mb-1">Richiedi {product.name}</h3>
                <p className="text-xs text-gray-500 mb-4">Compila i tuoi dati per inviare l'ordine d'acquisto.</p>

                <form id="order-form" onSubmit={handleSubmit} className="space-y-3">
                  <div>
                    <label htmlFor="order-name" className="block text-[11px] uppercase tracking-wider text-gray-600 font-semibold mb-1">
                      Nome e Cognome *
                    </label>
                    <input
                      type="text"
                      id="order-name"
                      name="name"
                      required
                      maxLength={100}
                      autoComplete="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="es. Maria Rossi"
                      className="w-full text-sm border border-gray-200 rounded-md p-2.5 focus:outline-none focus:border-gray-900 transition-colors"
                    />
                  </div>

                  <div>
                    <label htmlFor="order-email" className="block text-[11px] uppercase tracking-wider text-gray-600 font-semibold mb-1">
                      Email *
                    </label>
                    <input
                      type="email"
                      id="order-email"
                      name="email"
                      required
                      maxLength={254}
                      autoComplete="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="es. maria@example.com"
                      className="w-full text-sm border border-gray-200 rounded-md p-2.5 focus:outline-none focus:border-gray-900 transition-colors"
                    />
                  </div>

                  <div>
                    <label htmlFor="order-phone" className="block text-[11px] uppercase tracking-wider text-gray-600 font-semibold mb-1">
                      Telefono (opzionale)
                    </label>
                    <input
                      type="tel"
                      id="order-phone"
                      name="phone"
                      maxLength={25}
                      autoComplete="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="es. +39 333 1234567"
                      className="w-full text-sm border border-gray-200 rounded-md p-2.5 focus:outline-none focus:border-gray-900 transition-colors"
                    />
                  </div>

                  <div>
                    <label htmlFor="order-message" className="block text-[11px] uppercase tracking-wider text-gray-600 font-semibold mb-1">
                      Note o Personalizzazioni
                    </label>
                    <textarea
                      id="order-message"
                      name="message"
                      rows="2"
                      maxLength={2000}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Specifiche su colori, catena o tempi..."
                      className="w-full text-sm border border-gray-200 rounded-md p-2.5 focus:outline-none focus:border-gray-900 transition-colors resize-none"
                    ></textarea>
                  </div>
                  <Honeypot value={formData.website} onChange={handleChange} />
                  <Turnstile onToken={setTurnstileToken} />
                </form>

                {status === 'error' && (
                  <p role="alert" className="text-xs text-red-500 mt-2 font-medium">
                    {errorMessage}
                  </p>
                )}
              </div>

              <button
                key="submit"
                type="submit"
                form="order-form"
                disabled={status === 'submitting' || (turnstileEnabled && !turnstileToken)}
                className="w-full mt-4 text-center bg-gray-900 text-white py-3.5 rounded-md font-medium text-base hover:bg-gray-800 transition-colors shadow-md disabled:opacity-50"
              >
                {status === 'submitting' ? 'Invio in corso...' : 'Invia Ordine'}
              </button>
              <PrivacyNotice className="mt-3 text-center" />
            </div>
          ) : (
            <div className="flex flex-col h-full justify-between space-y-4">
              <div>
                <h2 id={titleId} className="text-2xl sm:text-3xl font-serif text-gray-900 mb-1">{product.name}</h2>
                <p className="text-xs text-pink-500 uppercase tracking-widest font-semibold mb-4">
                  Su Ordinazione
                </p>
                <p className="text-gray-600 text-sm sm:text-[15px] leading-relaxed whitespace-pre-line mb-4">
                  {product.description}
                </p>
                <div className="bg-gray-50 p-4 rounded-lg text-xs sm:text-sm text-gray-600 mb-4 space-y-2">
                  <p><strong>Dettagli:</strong> {product.details}</p>
                  <p><strong>Tempi di realizzazione:</strong> {product.madeTime || product.leadTime}.</p>
                  <p><strong>Prezzo:</strong> {product.price}</p>
                </div>
              </div>

              {/* key diversa da quella del pulsante di invio: React deve creare un nuovo
                  elemento invece di riusarlo, altrimenti il bottone diventa type="submit"
                  durante il clic e il form parte da solo */}
              <button
                key="open-form"
                type="button"
                onClick={() => setShowForm(true)}
                className="w-full block text-center bg-gray-900 text-white py-3.5 rounded-md font-medium text-base hover:bg-gray-800 transition-colors shadow-md"
              >
                Richiedi questa borsa
              </button>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}