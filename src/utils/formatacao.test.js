import { describe, it, expect } from 'vitest';
import { precoTexto } from './formatacao.js';

describe('precoTexto', () => {
  it.each([[1, '$'], [2, '$$'], [3, '$$$']])('%i → %s', (n, esperado) => {
    expect(precoTexto(n)).toBe(esperado);
  });
});
