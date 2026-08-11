import { projects } from "../../data/projects";
import { ProjectCard } from "./ProjectCard";
import { useReveal } from "../../hooks/useReveal";
import "./Projects.css";

export function Projects() {
  const revealRef = useReveal<HTMLDivElement>();

  const featuredProject = projects.find((project) => project.featured);
  const otherProjects = projects.filter((project) => !project.featured);

  return (
    <section id="projects" className="section projects">
      <div className="container">
        <div className="section-header">
          <p className="section-eyebrow">/projects</p>
          <h2 className="section-title">Proyectos</h2>
          <p className="section-subtitle">
            Una selección de proyectos en los que he trabajado. Cada uno
            proviene de <code>src/data/projects.ts</code> — agregar uno nuevo
            es tan simple como agregar un objeto a ese archivo.
          </p>
        </div>

        {featuredProject && (
          <div className="projects-featured">
            <ProjectCard project={featuredProject} featured />
          </div>
        )}

        <div ref={revealRef} className="projects-grid reveal">
          {otherProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
