import { Link } from 'react-router-dom';

export default function NaoEncontrado() {
  return (
    <section className="texto">
      <h1>Página não encontrada</h1>
      <p>O endereço que você acessou não existe ou o restaurante foi removido.</p>
      <p><Link to="/" className="link">Voltar ao início</Link></p>
    </section>
  );
}
