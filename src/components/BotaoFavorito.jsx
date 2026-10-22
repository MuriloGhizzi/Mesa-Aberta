export default function BotaoFavorito({ ativo, aoClicar, nome }) {
  return (
    <button
      type="button"
      className={`fav ${ativo ? 'fav--ativo' : ''}`}
      onClick={aoClicar}
      aria-pressed={ativo}
      aria-label={ativo ? `Remover ${nome} dos favoritos` : `Adicionar ${nome} aos favoritos`}
    >
      {ativo ? '♥' : '♡'}
    </button>
  );
}
