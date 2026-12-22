import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar'; // Viene importata solo qui
import Home from './pages/Home';
import Catalog from './pages/Catalog';
import Footer from './components/Footer'; 
import ScrollToTop from './components/ScrollToTop';
import Amigurumi from './pages/Amigurumi';
import About from './pages/About';
import Privacy from './pages/Privacy';
import NotFound from './pages/NotFound';

export default function App() {
  return (
    <BrowserRouter>

      <ScrollToTop />
      <Navbar />

      {/* Questo è il contenitore in cui React inietta la pagina corretta in base all'URL */}
      <div className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/catalogo" element={<Catalog />} />
          <Route path="/amigurumi" element={<Amigurumi />} />
          <Route path="/aboutme" element={<About />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>

    <Footer />

    </BrowserRouter>
  );
}