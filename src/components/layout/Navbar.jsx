import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import "./Navbar.css";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Our Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="navbar">
      <a href="#home" className="navbar-brand" onClick={closeMenu}>
        <span className="brand-symbol">N</span>

        <span className="brand-name">
          NexCraftEra
          <small>CRAFTING WHAT'S NEXT.</small>
        </span>
      </a>

      <nav
        id="main-navigation"
        className={`navbar-links ${menuOpen ? "active" : ""}`}
      >
        {navLinks.map((link) => (
          <a key={link.label} href={link.href} onClick={closeMenu}>
            {link.label}
          </a>
        ))}

        <a href="#contact" className="navbar-mobile-cta" onClick={closeMenu}>
          Let's Talk <ArrowUpRight size={16} />
        </a>
      </nav>

      <a href="#contact" className="navbar-cta">
        Let's Talk <ArrowUpRight size={16} />
      </a>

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
