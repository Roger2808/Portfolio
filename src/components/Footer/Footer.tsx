import { profile } from "../../data/profile";
import "./Footer.css";

const FOOTER_LINKS = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p className="footer-name">{profile.name}</p>

        <nav aria-label="Enlaces del footer">
          <ul className="footer-links">
            {FOOTER_LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="footer-social">
          <a href={profile.social.github} target="_blank" rel="noreferrer noopener">
            GitHub
          </a>
          <a href={profile.social.linkedin} target="_blank" rel="noreferrer noopener">
            LinkedIn
          </a>
        </div>

        <p className="footer-copy">
          © {year} {profile.name}
        </p>
      </div>
    </footer>
  );
}
