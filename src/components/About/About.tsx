import { profile } from "../../data/profile";
import { useReveal } from "../../hooks/useReveal";
import "./About.css";

export function About() {
  const revealRef = useReveal<HTMLDivElement>();

  return (
    <section id="about" className="section about">
      <div className="container">
        <div className="about-grid">
          <div className="section-header">
            <p className="section-eyebrow">/about</p>
            <h2 className="section-title">Sobre mí</h2>
          </div>

          <div ref={revealRef} className="about-content reveal">
            <div className="about-text">
              {profile.aboutParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="about-meta">
              <div className="about-meta-block">
                <h3>Actualmente aprendiendo</h3>
                <ul>
                  {profile.currentlyLearning.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="about-meta-block">
                <h3>Me interesa resolver</h3>
                <ul className="about-tags">
                  {profile.interests.map((item) => (
                    <li key={item} className="tag">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
