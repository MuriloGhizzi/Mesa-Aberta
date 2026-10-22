import { Link, useParams } from 'react-router-dom';
import BotaoFavorito from '../components/BotaoFavorito.jsx';
import AdSlot from '../components/AdSlot.jsx';
import NaoEncontrado from './NaoEncontrado.jsx';
import { precoTexto } from '../components/Cartao.jsx';

export default function Detalhe({ restaurantes, favoritos }) {
  const { id } = useParams();
  const r = restaurantes.find((x) => x.id === id);

  if (!r) return <NaoEncontrado />;

  return (
    <article className="detalhe">
      <p><Link to="/explorar" className="link">← Voltar para a lista</Link></p>
      {r.patrocinado && <span className="selo selo--inline">Patrocinado</span>}
      <div className="detalhe__titulo">
        <h1>{r.nome}</h1>
        <BotaoFavorito
          ativo={favoritos.ehFavorito(r.id)}
          aoClicar={() => favoritos.alternar(r.id)}
          nome={r.nome}
        />
      </div>
      <p className="cartao__categoria">{r.categoria} · {r.bairro}</p>
      <p className="cartao__meta">
        <span className="nota">★ {r.nota.toFixed(1)}</span>
        <span>({r.avaliacoes} avaliações)</span>
        <span className="preco">{precoTexto(r.preco)}</span>
      </p>
      <p>{r.descricao}</p>

      <h2>Informações</h2>
      <dl className="info">
        <dt>Horário</dt><dd>{r.aberto}</dd>
        <dt>Telefone</dt><dd>{r.telefone}</dd>
        <dt>Bairro</dt><dd>{r.bairro}</dd>
      </dl>

      <h2>Destaques</h2>
      <div className="chips">
        {r.destaques.map((d) => <span key={d} className="chip chip--estatico">{d}</span>)}
      </div>

      <AdSlot formato="lateral" />
    </article>
  );
}
