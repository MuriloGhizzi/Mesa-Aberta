import { Link, NavLink } from 'react-router-dom';

export default function Header({ totalFavoritos }) {
  return (
    <header className="header">
      <div className="container header__inner">
        <Link to="/" className="logo" aria-label="Mesa Aberta, página inicial">
          <span className="logo__marca" aria-hidden="true" />
          Mesa Aberta
        </Link>
        <nav className="nav" aria-label="Principal">
          <NavLink to="/" end>Início</NavLink>
          <NavLink to="/explorar">Explorar</NavLink>
          <NavLink to="/favoritos">
            Favoritos{totalFavoritos > 0 && <span className="badge">{totalFavoritos}</span>}
          </NavLink>
          <NavLink to="/sobre">Sobre</NavLink>
        </nav>
      </div>
    </header>
  );
}
