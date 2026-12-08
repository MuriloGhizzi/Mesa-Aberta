import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import Cartao from '../components/Cartao.jsx';
import AdSlot from '../components/AdSlot.jsx';
import { filtrarRestaurantes, listarCategorias } from '../utils/busca.js';

export default function Explorar({ restaurantes, favoritos }) {
  // Filtros ficam na URL: permite compartilhar e usar o botão "voltar".
  const [params, setParams] = useSearchParams();
  const q = params.get('q') ?? '';
  const categoria = params.get('categoria') ?? '';
  const preco = params.get('preco') ?? '';
  const ordem = params.get('ordem') ?? 'nota';

  const categorias = useMemo(() => listarCategorias(restaurantes), [restaurantes]);

  function atualizar(chave, valor) {
    const novo = new URLSearchParams(params);
    if (valor) novo.set(chave, valor);
    else novo.delete(chave);
    setParams(novo, { replace: true });
  }

  const resultado = useMemo(
    () => filtrarRestaurantes(restaurantes, { q, categoria, preco, ordem }),
    [restaurantes, q, categoria, preco, ordem]
  );

  return (
    <>
      <h1>Explorar restaurantes</h1>

      <form className="filtros" onSubmit={(e) => e.preventDefault()}>
        <label>
          Busca
          <input
            type="search"
            value={q}
            placeholder="Nome, bairro, cozinha..."
            onChange={(e) => atualizar('q', e.target.value)}
          />
        </label>
        <label>
          Categoria
          <select value={categoria} onChange={(e) => atualizar('categoria', e.target.value)}>
            <option value="">Todas</option>
            {categorias.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </label>
        <label>
          Faixa de preço
          <select value={preco} onChange={(e) => atualizar('preco', e.target.value)}>
            <option value="">Qualquer</option>
            <option value="1">$ (econômico)</option>
            <option value="2">$$ (moderado)</option>
            <option value="3">$$$ (sofisticado)</option>
          </select>
        </label>
        <label>
          Ordenar por
          <select value={ordem} onChange={(e) => atualizar('ordem', e.target.value)}>
            <option value="nota">Melhor nota</option>
            <option value="avaliacoes">Mais avaliados</option>
            <option value="preco">Menor preço</option>
            <option value="nome">Nome (A–Z)</option>
          </select>
        </label>
        <button type="button" className="btn btn--sec" onClick={() => setParams({})}>
          Limpar filtros
        </button>
      </form>

      <p className="contagem" aria-live="polite">
        {resultado.length} {resultado.length === 1 ? 'resultado' : 'resultados'}
      </p>

      {resultado.length === 0 ? (
        <p className="vazio">Nenhum restaurante encontrado. Tente outros filtros.</p>
      ) : (
        <div className="grade">
          {resultado.map((r) => (
            <Cartao key={r.id} restaurante={r} favoritos={favoritos} />
          ))}
        </div>
      )}

      <AdSlot />
    </>
  );
}
