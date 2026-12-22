import YarnIcon from './YarnIcon';

/** Mostra la foto, oppure un segnaposto ben riconoscibile finché la foto non c'è. */
export default function PhotoSlot({ src, alt, className = '' }) {
  if (src) {
    return (
      <img src={src} alt={alt} loading="lazy" decoding="async" className={`w-full object-cover ${className}`} />
    );
  }

  return (
    <div
      className={`w-full flex flex-col items-center justify-center gap-3 p-6 text-center border border-dashed border-tortora bg-sabbia/30 text-moka ${className}`}
    >
      <YarnIcon className="w-8 h-8 text-tortora" />
      <p className="text-xs leading-relaxed">
        <span className="block font-semibold">Foto segnaposto</span>
        {alt}
      </p>
    </div>
  );
}
