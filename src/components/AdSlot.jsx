// Espaço reservado para anúncios (banner de patrocinador, AdSense etc.).
// Nesta versão exibe apenas um placeholder identificado como publicidade.
export default function AdSlot({ formato = 'banner' }) {
  return (
    <aside className={`ad ad--${formato}`} aria-label="Publicidade">
      <span className="ad__rotulo">Publicidade</span>
      <p>Seu restaurante aqui. Anuncie na Mesa Aberta.</p>
    </aside>
  );
}
