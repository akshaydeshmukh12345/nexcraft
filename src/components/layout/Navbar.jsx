// Site-wide route navigation and responsive mobile menu.
import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Menu, X } from "lucide-react";

const navLinks = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Our Work", to: "/work" },
  { label: "Services", to: "/services" },
  { label: "Contact", to: "/contact" },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <header className="navbar">
      {/* BRAND */}
      <Link
        to="/"
        className="navbar-brand"
        onClick={closeMenu}
        aria-label="NexCraft home"
      >
        <span className="brand-mark">
          <img
            src="/images/nexcraft-nc-mark.png"
            alt="NexCraft NC monogram"
            className="brand-mark-image"
          />
        </span>
      </Link>

      {/* NAVIGATION */}
      <nav
        id="main-navigation"
        className={`navbar-links ${menuOpen ? "active" : ""}`}
      >
        {navLinks.map((link) => (
          <Link key={link.label} to={link.to} onClick={closeMenu}>
            {link.label}
          </Link>
        ))}

        {/* MOBILE CTA */}
        <Link
          to="/start-a-project"
          className="navbar-mobile-cta"
          onClick={closeMenu}
        >
          Let's Talk
          <ArrowUpRight size={16} />
        </Link>
      </nav>

      {/* DESKTOP CTA */}
      <Link to="/start-a-project" className="navbar-cta">
        Let's Talk
        <ArrowUpRight size={16} />
      </Link>

      {/* MOBILE MENU BUTTON */}
      <button
        type="button"
        className="navbar-menu-toggle"
        onClick={() => setMenuOpen((previous) => !previous)}
        aria-label={menuOpen ? "Close menu" : "Open menu"}
        aria-expanded={menuOpen}
        aria-controls="main-navigation"
      >
        {menuOpen ? <X size={23} /> : <Menu size={23} />}
      </button>
    </header>
  );
}

export default Navbar;
