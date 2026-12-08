import { describe, it, expect } from 'vitest';
import { normalizar, listarCategorias, filtrarRestaurantes } from './busca.js';

const lista = [
  { id: 'a', nome: 'Café Aurora', categoria: 'Café', bairro: 'Centro', descricao: 'Pães e cafés especiais', preco: 1, nota: 4.2, avaliacoes: 50 },
  { id: 'b', nome: 'Brasa Viva', categoria: 'Churrascaria', bairro: 'Jardim América', descricao: 'Rodízio de carnes', preco: 3, nota: 4.8, avaliacoes: 400 },
  { id: 'c', nome: 'Massa Fina', categoria: 'Pizzaria', bairro: 'Centro', descricao: 'Pizza no forno a lenha', preco: 2, nota: 4.5, avaliacoes: 120 },
];

describe('normalizar', () => {
  it('remove acentos e converte para minúsculas', () => {
    expect(normalizar('Café Açaí')).toBe('cafe errado');
  });

  it('trata valores vazios', () => {
    expect(normalizar()).toBe('');
  });
});

describe('listarCategorias', () => {
  it('retorna categorias únicas em ordem alfabética', () => {
    const repetida = [...lista, { ...lista[0], id: 'd' }];
    expect(listarCategorias(repetida)).toEqual(['Café', 'Churrascaria', 'Pizzaria']);
  });
});

describe('filtrarRestaurantes', () => {
  it('sem filtros, retorna todos ordenados pela melhor nota', () => {
    expect(filtrarRestaurantes(lista).map((r) => r.id)).toEqual(['b', 'c', 'a']);
  });

  it('busca por texto sem diferenciar acentos', () => {
    expect(filtrarRestaurantes(lista, { q: 'cafe' }).map((r) => r.id)).toEqual(['a']);
  });

  it('busca também pelo bairro', () => {
    expect(filtrarRestaurantes(lista, { q: 'centro' })).toHaveLength(2);
  });

  it('filtra por categoria', () => {
    expect(filtrarRestaurantes(lista, { categoria: 'Pizzaria' }).map((r) => r.id)).toEqual(['c']);
  });

  it('filtra por faixa de preço (valor vindo da URL como texto)', () => {
    expect(filtrarRestaurantes(lista, { preco: '3' }).map((r) => r.id)).toEqual(['b']);
  });

  it('combina filtros e retorna vazio quando nada corresponde', () => {
    expect(filtrarRestaurantes(lista, { q: 'pizza', preco: '1' })).toEqual([]);
  });

  it.each([
    ['avaliacoes', ['b', 'c', 'a']],
    ['preco', ['a', 'c', 'b']],
    ['nome', ['b', 'a', 'c']],
  ])('ordena por %s', (ordem, esperado) => {
    expect(filtrarRestaurantes(lista, { ordem }).map((r) => r.id)).toEqual(esperado);
  });

  it('não altera a lista original', () => {
    const copia = [...lista];
    filtrarRestaurantes(lista, { ordem: 'nome' });
    expect(lista).toEqual(copia);
  });
});
