import { useEffect, useState } from "react";
import { profile } from "../../data/profile";
import "./Navbar.css";

const NAV_LINKS = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  // Cierra el menú móvil al cambiar el tamaño de la ventana a desktop.
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 720) setIsOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const closeMenu = () => setIsOpen(false);

  return (
    <header className="navbar">
      <div className="navbar-inner container">
        <a href="#top" className="navbar-brand" onClick={closeMenu}>
          {profile.name}
        </a>

        <nav
          id="primary-navigation"
          className={`navbar-nav ${isOpen ? "is-open" : ""}`}
          aria-label="Navegación principal"
        >
          <ul>
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href} onClick={closeMenu}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="navbar-social">
            <a
              href={profile.social.github}
              target="_blank"
              rel="noreferrer noopener"
              aria-label="Perfil de GitHub"
              onClick={closeMenu}
            >
              GitHub
            </a>
            <a
              href={profile.social.linkedin}
              target="_blank"
              rel="noreferrer noopener"
              aria-label="Perfil de LinkedIn"
              onClick={closeMenu}
            >
              LinkedIn
            </a>
          </div>
        </nav>

        <button
          type="button"
          className={`navbar-toggle ${isOpen ? "is-open" : ""}`}
          aria-expanded={isOpen}
          aria-controls="primary-navigation"
          aria-label={isOpen ? "Cerrar menú" : "Abrir menú"}
          onClick={() => setIsOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}
