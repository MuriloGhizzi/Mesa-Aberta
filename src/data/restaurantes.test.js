import { describe, it, expect } from 'vitest';
import restaurantes from './restaurantes.json';

// Garante que a base de dados usada pela aplicação está íntegra.
describe('base de restaurantes', () => {
  it('possui restaurantes cadastrados', () => {
    expect(restaurantes.length).toBeGreaterThan(0);
  });

  it('não possui ids repetidos', () => {
    const ids = restaurantes.map((r) => r.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it.each(restaurantes.map((r) => [r.id, r]))('%s possui os campos obrigatórios válidos', (_id, r) => {
    expect(r.nome).toBeTruthy();
    expect(r.categoria).toBeTruthy();
    expect([1, 2, 3]).toContain(r.preco);
    expect(r.nota).toBeGreaterThanOrEqual(0);
    expect(r.nota).toBeLessThanOrEqual(5);
  });
});
