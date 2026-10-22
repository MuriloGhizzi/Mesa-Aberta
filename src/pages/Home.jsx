import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import Cartao from '../components/Cartao.jsx';
import AdSlot from '../components/AdSlot.jsx';

export default function Home({ restaurantes, favoritos }) {
  const [busca, setBusca] = useState('');
  const navegar = useNavigate();

  const categorias = [...new Set(restaurantes.map((r) => r.categoria))];
  const destaques = [...restaurantes].sort((a, b) => b.nota - a.nota).slice(0, 3);

  function enviar(e) {
    e.preventDefault();
    navegar(`/explorar?q=${encodeURIComponent(busca.trim())}`);
  }

  return (
    <>
      <section className="hero">
        <h1>Encontre onde comer hoje.</h1>
        <p>Busque por nome, tipo de cozinha ou bairro e salve seus lugares favoritos.</p>
        <form onSubmit={enviar} className="hero__busca" role="search">
          <label htmlFor="busca-home" className="sr-only">Buscar restaurantes</label>
          <input
            id="busca-home"
            type="search"
            placeholder="Ex.: pizza, café, Centro..."
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
          />
          <button type="submit" className="btn">Buscar</button>
        </form>
      </section>

      <section>
        <h2>Categorias</h2>
        <div className="chips">
          {categorias.map((c) => (
            <Link key={c} className="chip" to={`/explorar?categoria=${encodeURIComponent(c)}`}>
              {c}
            </Link>
          ))}
        </div>
      </section>

      <AdSlot />

      <section>
        <h2>Mais bem avaliados</h2>
        <div className="grade">
          {destaques.map((r) => (
            <Cartao key={r.id} restaurante={r} favoritos={favoritos} />
          ))}
        </div>
        <p><Link to="/explorar" className="link">Ver todos os restaurantes →</Link></p>
      </section>
    </>
  );
}
