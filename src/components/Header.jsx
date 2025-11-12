import { Link, useLocation } from "react-router-dom";
import MDBIcon from "./MDBIcon";

function Header() {
  const location = useLocation();
  const isHomePage = location.pathname === "/";

  return (
    <header
      className="bg-matcha-cream text-charcoal-brew py-4 px-6"
      role="banner"
    >
      <div className="container mx-auto flex justify-between items-center gap-4">
        <MDBIcon />
        <nav
          className="flex items-center gap-6 flex-wrap"
          role="navigation"
          aria-label="Main navigation"
        >
          <Link
            to="/movies"
            className="hover:underline whitespace-nowrap font-medium px-2"
          >
            Movies
          </Link>
          <Link
            to="/people"
            className="hover:underline whitespace-nowrap font-medium px-2"
          >
            People
          </Link>
        </nav>
      </div>
    </header>
  );
}

export default Header;
