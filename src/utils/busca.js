// Regras de busca, filtro e ordenação usadas na página Explorar.
// Ficam isoladas aqui para poderem ser testadas sem renderizar a interface.

/** Converte para minúsculas e remove acentos ("Café" → "cafe"). */
export function normalizar(texto = '') {
  return String(texto)
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '');
}

/** Lista de categorias únicas, em ordem alfabética. */
export function listarCategorias(restaurantes) {
  return [...new Set(restaurantes.map((r) => r.categoria))].sort((a, b) =>
    a.localeCompare(b, 'pt-BR')
  );
}

/** Compara dois restaurantes de acordo com o critério de ordenação. */
function comparar(ordem) {
  if (ordem === 'avaliacoes') return (a, b) => b.avaliacoes - a.avaliacoes;
  if (ordem === 'preco') return (a, b) => a.preco - b.preco;
  if (ordem === 'nome') return (a, b) => a.nome.localeCompare(b.nome, 'pt-BR');
  return (a, b) => b.nota - a.nota; // padrão: melhor nota
}

/**
 * Aplica busca por texto, filtro de categoria, filtro de preço e ordenação.
 * Não altera a lista original.
 */
export function filtrarRestaurantes(
  restaurantes,
  { q = '', categoria = '', preco = '', ordem = 'nota' } = {}
) {
  const termo = normalizar(q.trim());
  return restaurantes
    .filter((r) => !categoria || r.categoria === categoria)
    .filter((r) => !preco || r.preco === Number(preco))
    .filter(
      (r) =>
        !termo ||
        normalizar(`${r.nome} ${r.categoria} ${r.bairro} ${r.descricao}`).includes(termo)
    )
    .sort(comparar(ordem));
}
