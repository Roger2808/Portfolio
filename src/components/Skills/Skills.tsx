import { skills, skillCategoryLabels } from "../../data/skills";
import type { SkillCategory } from "../../types";
import { useReveal } from "../../hooks/useReveal";
import "./Skills.css";

const CATEGORY_ORDER: SkillCategory[] = [
  "frontend",
  "backend",
  "databases",
  "tools",
];

export function Skills() {
  const revealRef = useReveal<HTMLDivElement>();

  const groupedSkills = CATEGORY_ORDER.map((category) => ({
    category,
    label: skillCategoryLabels[category],
    items: skills.filter((skill) => skill.category === category),
  })).filter((group) => group.items.length > 0);

  return (
    <section id="skills" className="section skills">
      <div className="container">
        <div className="section-header">
          <p className="section-eyebrow">/skills</p>
          <h2 className="section-title">Tecnologías</h2>
          <p className="section-subtitle">
            Herramientas que uso con regularidad para construir software de
            principio a fin.
          </p>
        </div>

        <div ref={revealRef} className="skills-grid reveal">
          {groupedSkills.map((group) => (
            <div key={group.category} className="skills-column">
              <h3 className="skills-column-title">{group.label}</h3>
              <ul>
                {group.items.map((skill) => (
                  <li key={skill.name}>{skill.name}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
