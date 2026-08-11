import { profile } from "../../data/profile";
import "./Hero.css";

export function Hero() {
  return (
    <section id="top" className="hero">
      <div className="container hero-inner">
        <p className="hero-eyebrow" aria-hidden="true">
          $ whoami
          <span className="hero-cursor" />
        </p>

        <h1 className="hero-name">{profile.name}</h1>
        <p className="hero-role">// {profile.role}</p>
        <p className="hero-tagline">{profile.tagline}</p>

        <div className="hero-actions">
          <a href="#projects" className="btn btn-primary">
            Ver proyectos
          </a>
          <a
            href={profile.social.github}
            target="_blank"
            rel="noreferrer noopener"
            className="btn btn-secondary"
          >
            GitHub
          </a>
          <a
            href={profile.social.linkedin}
            target="_blank"
            rel="noreferrer noopener"
            className="btn btn-secondary"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}
