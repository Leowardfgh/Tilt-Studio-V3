import "../styles/lost.css";
import { Link } from "react-router";

export default function Lost() {
  return (
    <>
      <div id="rootdbg">
        <h1 className="txt">On dirais que vous êtes perdu ?</h1>
        <Link to="/accueil" className="txt">
          Je veux retourner à la page d'accueil
        </Link>
      </div>
    </>
  );
}
