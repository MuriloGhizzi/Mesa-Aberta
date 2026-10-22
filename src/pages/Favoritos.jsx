import { Link } from 'react-router-dom';
import Cartao from '../components/Cartao.jsx';

export default function Favoritos({ restaurantes, favoritos }) {
  const lista = restaurantes.filter((r) => favoritos.ehFavorito(r.id));

  return (
    <>
      <h1>Meus favoritos</h1>
      {lista.length === 0 ? (
        <p className="vazio">
          Você ainda não salvou nenhum lugar. <Link to="/explorar" className="link">Explore restaurantes</Link> e toque no coração.
        </p>
      ) : (
        <div className="grade">
          {lista.map((r) => (
            <Cartao key={r.id} restaurante={r} favoritos={favoritos} />
          ))}
        </div>
      )}
    </>
  );
}
