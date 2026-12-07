import { Route, Routes } from 'react-router-dom';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import Home from './pages/Home.jsx';
import Explorar from './pages/Explorar.jsx';
import Detalhe from './pages/Detalhe.jsx';
import Favoritos from './pages/Favoritos.jsx';
import Sobre from './pages/Sobre.jsx';
import NaoEncontrado from './pages/NaoEncontrado.jsx';
import useFavoritos from './hooks/useFavoritos.js';
import restaurantes from './data/restaurantes.json';
import Inexistente from './components/Inexistente';

export default function App() {
  const favoritos = useFavoritos();
  const props = { restaurantes, favoritos };

  return (
    <>
      <Header totalFavoritos={favoritos.ids.length} />
      <main className="container">
        <Routes>
          <Route path="/" element={<Home {...props} />} />
          <Route path="/explorar" element={<Explorar {...props} />} />
          <Route path="/restaurante/:id" element={<Detalhe {...props} />} />
          <Route path="/favoritos" element={<Favoritos {...props} />} />
          <Route path="/sobre" element={<Sobre />} />
          <Route path="*" element={<NaoEncontrado />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
