import { useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function NotFound() {
  useEffect(() => {
    document.title = 'Pagina non trovata | Actjtude';
    return () => {
      document.title = 'Actjtude';
    };
  }, []);

  return (
    <div className="min-h-[calc(100svh-4rem)] bg-calce text-carbone antialiased flex items-center justify-center px-6 py-24">
      <div className="max-w-lg text-center space-y-6">
        <span className="text-xs uppercase tracking-[0.3em] text-tortora font-medium block">Errore 404</span>
        <h1 className="font-display text-4xl sm:text-5xl uppercase tracking-wide">Filo perso</h1>
        <p className="text-moka text-sm sm:text-base font-light leading-relaxed">
          La pagina che cerchi non esiste o è stata spostata. Puoi tornare alla home o dare un'occhiata alla collezione.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
          <Link
            to="/"
            className="inline-flex justify-center items-center px-8 py-3.5 rounded-full text-xs uppercase tracking-widest font-medium bg-carbone text-calce hover:opacity-90 transition-opacity"
          >
            Torna alla Home
          </Link>
          <Link
            to="/catalogo"
            className="inline-flex justify-center items-center px-8 py-3.5 rounded-full text-xs uppercase tracking-widest font-medium border border-carbone text-carbone hover:bg-carbone hover:text-calce transition-colors"
          >
            Vedi la Collezione
          </Link>
        </div>
      </div>
    </div>
  );
}
