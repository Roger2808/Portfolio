// ============================================================================
// Tipos globales de la aplicación
// ============================================================================
// Este archivo centraliza las formas de datos que usan las secciones del
// portafolio. Si agregas un campo nuevo a un proyecto o a una tecnología,
// hazlo aquí primero para mantener el tipado consistente en todo el sitio.

/** Estado de desarrollo/publicación de un proyecto. */
export type ProjectStatus = "completed" | "in-progress" | "archived";

/** Una tecnología individual dentro de una tarjeta de proyecto. */
export type ProjectTech = string;

/** Estructura de un proyecto mostrado en la sección Projects. */
export interface Project {
  /** Identificador único, usado como key en las listas. */
  id: string;
  /** Nombre del proyecto. */
  name: string;
  /** Descripción corta (1-3 frases) que se muestra en la tarjeta. */
  description: string;
  /** Ruta de la imagen/screenshot. Colócala en src/assets/projects/. */
  image: string;
  /** Texto alternativo descriptivo para la imagen (accesibilidad). */
  imageAlt: string;
  /** Tecnologías usadas, se muestran como etiquetas. */
  technologies: ProjectTech[];
  /** Estado actual del proyecto. */
  status: ProjectStatus;
  /** URL de la demo en vivo. Si es undefined, el botón se oculta. */
  demoUrl?: string;
  /** URL del repositorio en GitHub. Si es undefined, el botón se oculta. */
  repoUrl?: string;
  /** Lista corta de características/funcionalidades principales. */
  features: string[];
  /** Si es true, el proyecto aparece en la sección "Featured Project". */
  featured?: boolean;
}

/** Categorías utilizadas para agrupar tecnologías en la sección Skills. */
export type SkillCategory =
  | "frontend"
  | "backend"
  | "databases"
  | "tools";

/** Una tecnología/habilidad individual. */
export interface Skill {
  /** Nombre visible de la tecnología. */
  name: string;
  /** Categoría a la que pertenece. */
  category: SkillCategory;
}

/** Enlaces sociales/profesionales reutilizados en varias secciones. */
export interface SocialLinks {
  github: string;
  linkedin: string;
  email: string;
}

/** Información central del perfil (nombre, rol, textos, enlaces). */
export interface Profile {
  name: string;
  role: string;
  tagline: string;
  aboutParagraphs: string[];
  currentlyLearning: string[];
  interests: string[];
  social: SocialLinks;
  location?: string;
}
