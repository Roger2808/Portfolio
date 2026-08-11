import type { Project, ProjectStatus } from "../../types";

const STATUS_LABEL: Record<ProjectStatus, string> = {
  completed: "Completado",
  "in-progress": "En progreso",
  archived: "Archivado",
};

const STATUS_CLASS: Record<ProjectStatus, string> = {
  completed: "status-completed",
  "in-progress": "status-progress",
  archived: "status-archived",
};

interface ProjectCardProps {
  project: Project;
  /** Cuando es true, aplica el estilo ampliado de "proyecto destacado". */
  featured?: boolean;
}

export function ProjectCard({ project, featured = false }: ProjectCardProps) {
  const hasDemo = Boolean(project.demoUrl);
  const hasRepo = Boolean(project.repoUrl);

  return (
    <article className={`project-card ${featured ? "project-card-featured" : ""}`}>
      <div className="project-card-media">
        <img src={project.image} alt={project.imageAlt} loading="lazy" />
      </div>

      <div className="project-card-body">
        {featured && <span className="featured-badge">Proyecto destacado</span>}
        <div className="project-card-heading">
          <h3>{project.name}</h3>
          <span className={`status-dot ${STATUS_CLASS[project.status]}`}>
            <span className="status-dot-mark" aria-hidden="true" />
            {STATUS_LABEL[project.status]}
          </span>
        </div>

        <p className="project-card-description">{project.description}</p>

        {project.features.length > 0 && (
          <ul className="project-card-features">
            {project.features.slice(0, featured ? 6 : 3).map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
        )}

        <ul className="project-card-tech">
          {project.technologies.map((tech) => (
            <li key={tech} className="tag">
              {tech}
            </li>
          ))}
        </ul>

        {(hasDemo || hasRepo) && (
          <div className="project-card-actions">
            {hasDemo && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="btn btn-primary btn-sm"
              >
                Ver demo
              </a>
            )}
            {hasRepo && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="btn btn-secondary btn-sm"
              >
                Repositorio
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
