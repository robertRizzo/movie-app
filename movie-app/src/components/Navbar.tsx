/**
 * Detta är en enkel navigationsmeny.
 * Den innehåller länkar till startsidan och till sidan med favoriter.
 * 
 * Med react-dom kan menyn byta sida utan att ladda om hela appen.
 */

import { Link } from "react-router-dom";
import './Navbar.css';

export default function Navbar() {
  return (
    <nav className="navbar" aria-label="Huvudnavigation">
      <ul>
        <li>
          <Link className="nav-link" to="/">Hem</Link>
        </li>
        <li>
          <Link className="nav-link" to="/favorites">Favoriter</Link>
        </li>
      </ul>
    </nav>
  );
}
