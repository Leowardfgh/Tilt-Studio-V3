import { Link } from "react-router";

export default function Header() {
  return (
    <header>
      <Menu />
    </header>
  );
}

function Menu() {
  return (
    <div className="menu">
      <div className="menudbg">
        <strong className="title"></strong>

        <nav>
          <Link to="/accueil" className="link">
            Accueil
          </Link>
          <Link to="/Medias" className="link">
            Médias
          </Link>
          <Link to="/Jeu" className="link">
            Jeu
          </Link>
        </nav>
      </div>
    </div>
  );
}
