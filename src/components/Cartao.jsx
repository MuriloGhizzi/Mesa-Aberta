import { Link } from 'react-router-dom';
import BotaoFavorito from './BotaoFavorito.jsx';
import { precoTexto } from '../utils/formatacao.js';

export default function Cartao({ restaurante: r, favoritos }) {
  return (
    <article className="cartao">
      {r.patrocinado && <span className="selo">Patrocinado</span>}
      <div className="cartao__topo">
        <p className="cartao__categoria">{r.categoria} · {r.bairro}</p>
        <BotaoFavorito
          ativo={favoritos.ehFavorito(r.id)}
          aoClicar={() => favoritos.alternar(r.id)}
          nome={r.nome}
        />
      </div>
      <h3><Link to={`/restaurante/${r.id}`}>{r.nome}</Link></h3>
      <p className="cartao__meta">
        <span className="nota">★ {r.nota.toFixed(1)}</span>
        <span>({r.avaliacoes})</span>
        <span className="preco">{precoTexto(r.preco)}</span>
      </p>
      <p className="cartao__descricao">{r.descricao}</p>
    </article>
  );
}
