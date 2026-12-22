import { useEffect, useState } from 'react';
import CustomRequestModal from '../components/CustomRequestModal';
import PhotoSlot from '../components/PhotoSlot';
// Foto e testi si cambiano in amigurumi.json. Le voci tra [parentesi quadre] e le
// foto con "image": null sono segnaposto da sostituire prima della pubblicazione.
import content from '../amigurumi.json';

function RequestButton({ onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-block border border-carbone text-carbone px-6 sm:px-8 py-3 text-xs uppercase tracking-[0.2em] font-medium hover:bg-carbone hover:text-calce transition-all duration-300 cursor-pointer"
    >
      Raccontami la tua idea
    </button>
  );
}

export default function Amigurumi() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const openModal = () => setIsModalOpen(true);

  useEffect(() => {
    document.title = 'Amigurumi | Actjtude';
    return () => {
      document.title = 'Actjtude';
    };
  }, []);

  return (
    <div className="bg-calce text-carbone antialiased">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 pt-12 pb-24 space-y-20 md:space-y-28">

        {/* Testata */}
        <header className="grid md:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl tracking-tight uppercase mb-6">
              Amigurumi
            </h1>
            <p className="text-moka text-base sm:text-lg font-light leading-relaxed max-w-md mb-8">
              Piccoli personaggi all'uncinetto, lavorati a mano maglia dopo maglia. Ognuno nasce su richiesta, a partire
              dalla tua idea.
            </p>
            <RequestButton onClick={openModal} />
          </div>
          <PhotoSlot src={content.hero.image} alt={content.hero.photo} className="aspect-[4/3]" />
        </header>

        {/* Lavorazione */}
        <section aria-labelledby="amigurumi-steps">
          <h2 id="amigurumi-steps" className="font-display text-2xl sm:text-3xl uppercase mb-10">
            Come nasce un amigurumi
          </h2>
          <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
            {content.steps.map((step, index) => (
              <li key={step.title}>
                <PhotoSlot src={step.image} alt={step.photo} className="aspect-[4/3] lg:aspect-[4/5]" />
                <h3 className="text-lg mt-5 mb-2">
                  {index + 1}. {step.title}
                </h3>
                <p className="text-moka text-sm font-light leading-relaxed">{step.text}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Esempi */}
        <section aria-labelledby="amigurumi-examples">
          <h2 id="amigurumi-examples" className="font-display text-2xl sm:text-3xl uppercase mb-10">
            Alcune creazioni
          </h2>
          <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {content.examples.map((example) => (
              <li key={example.name}>
                <PhotoSlot src={example.image} alt={example.name} className="aspect-square" />
                <h3 className="text-lg mt-4 mb-1">{example.name}</h3>
                <p className="text-moka text-sm font-light leading-relaxed">{example.description}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* Informazioni e richiesta */}
        <section
          aria-labelledby="amigurumi-request"
          className="border border-sabbia bg-sabbia/20 p-8 sm:p-14 grid md:grid-cols-2 gap-10 lg:gap-16"
        >
          <div>
            <h2 id="amigurumi-request" className="font-display text-2xl sm:text-3xl uppercase mb-4">
              Il tuo, su misura
            </h2>
            <p className="text-moka text-sm font-light leading-relaxed mb-8 max-w-md">
              Descrivi il personaggio che vorresti, con i colori e la dimensione che immagini. Riceverai una risposta via
              email per valutare insieme il progetto.
            </p>
            <RequestButton onClick={openModal} />
          </div>
          <dl className="text-sm divide-y divide-sabbia">
            {content.info.map(({ label, value }) => (
              <div key={label} className="flex justify-between gap-6 py-3">
                <dt className="font-medium">{label}</dt>
                <dd className="text-moka text-right">{value}</dd>
              </div>
            ))}
          </dl>
        </section>

      </div>

      {isModalOpen && (
        <CustomRequestModal
          topic="amigurumi"
          label="Amigurumi su misura"
          placeholder="Che personaggio vorresti? Colori, dimensione, se è un regalo..."
          onClose={() => setIsModalOpen(false)}
        />
      )}
    </div>
  );
}
