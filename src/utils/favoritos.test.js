import { describe, it, expect } from 'vitest';
import { alternarFavorito } from './favoritos.js';

describe('alternarFavorito', () => {
  it('adiciona um restaurante que ainda não é favorito', () => {
    expect(alternarFavorito(['a'], 'b')).toEqual(['a', 'b']);
  });

  it('remove um restaurante que já é favorito', () => {
    expect(alternarFavorito(['a', 'b'], 'a')).toEqual(['b']);
  });

  it('não altera a lista original', () => {
    const ids = ['a'];
    alternarFavorito(ids, 'b');
    expect(ids).toEqual(['a']);
  });
});
