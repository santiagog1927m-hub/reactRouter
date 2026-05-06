import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <h2> BEESOCC</h2>

      <div className="links">
        <Link to="/">Inicio</Link>
        <Link to="/equipos">Equipos</Link>
        <Link to="/jugadores">Jugadores</Link>
      </div>
    </nav>
  );
}

export default Navbar;