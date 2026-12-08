import { useCallback, useEffect, useState } from 'react';
import { alternarFavorito } from '../utils/favoritos.js';

const CHAVE = 'mesa-aberta:favoritos';

function ler() {
  try {
    const bruto = localStorage.getItem(CHAVE);
    return bruto ? JSON.parse(bruto) : [];
  } catch {
    return [];
  }
}

export default function useFavoritos() {
  const [ids, setIds] = useState(ler);

  useEffect(() => {
    try {
      localStorage.setItem(CHAVE, JSON.stringify(ids));
    } catch {
      /* armazenamento indisponível: ignora */
    }
  }, [ids]);

  const alternar = useCallback((id) => {
    setIds((atual) => alternarFavorito(atual, id));
  }, []);

  const ehFavorito = useCallback((id) => ids.includes(id), [ids]);

  return { ids, alternar, ehFavorito };
}
