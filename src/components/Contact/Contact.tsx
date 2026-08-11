import { profile } from "../../data/profile";
import "./Contact.css";

export function Contact() {
  return (
    <section id="contact" className="section contact">
      <div className="container contact-inner">
        <div className="section-header">
          <p className="section-eyebrow">/contact</p>
          <h2 className="section-title">Hablemos</h2>
          <p className="section-subtitle">
            ¿Tienes un proyecto en mente o quieres conversar? Escríbeme por
            cualquiera de estos medios.
          </p>
        </div>

        <ul className="contact-list">
          <li>
            <a href={`mailto:${profile.social.email}`} className="contact-link">
              <span className="contact-label">Email</span>
              <span className="contact-value">{profile.social.email}</span>
            </a>
          </li>
          <li>
            <a
              href={profile.social.github}
              target="_blank"
              rel="noreferrer noopener"
              className="contact-link"
            >
              <span className="contact-label">GitHub</span>
              <span className="contact-value">
                {profile.social.github.replace("https://", "")}
              </span>
            </a>
          </li>
          <li>
            <a
              href={profile.social.linkedin}
              target="_blank"
              rel="noreferrer noopener"
              className="contact-link"
            >
              <span className="contact-label">LinkedIn</span>
              <span className="contact-value">
                {profile.social.linkedin.replace("https://", "")}
              </span>
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}
