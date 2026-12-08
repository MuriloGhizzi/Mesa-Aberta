// Regra de favoritos: adiciona o id se ainda não estiver na lista, remove se já estiver.
export function alternarFavorito(ids, id) {
  return ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id];
}
