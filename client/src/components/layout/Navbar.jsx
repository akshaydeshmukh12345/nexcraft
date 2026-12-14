// Site-wide route navigation and responsive mobile menu.
import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { motion } from "framer-motion";
import { mainNav as navLinks } from "../../app/navigation";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isCompact, setIsCompact] = useState(false);
  const lastScrollY = useRef(0);
  const { pathname } = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      if (currentY <= 40) {
        setIsCompact(false);
      } else if (currentY > lastScrollY.current + 4) {
        setIsCompact(true);
      } else if (currentY < lastScrollY.current - 4) {
        setIsCompact(false);
      }
      lastScrollY.current = currentY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  const handleKeyDown = (event) => {
    if (event.key === "Escape") closeMenu();
  };

  return (
    <header
      className={`navbar ${isCompact ? "navbar--compact" : ""}`}
      onKeyDown={handleKeyDown}
    >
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
        {navLinks.map((link) => {
          const isActive =
            link.to === "/"
              ? pathname === "/"
              : pathname.startsWith(link.to);

          return (
            <Link
              key={link.label}
              to={link.to}
              onClick={closeMenu}
              className={isActive ? "is-active" : undefined}
              aria-current={isActive ? "page" : undefined}
            >
              {isActive && (
                <motion.span
                  layoutId="navbar-active-pill"
                  className="navbar-active-indicator"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  aria-hidden="true"
                />
              )}
              <span className="navbar-link-label">{link.label}</span>
            </Link>
          );
        })}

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
