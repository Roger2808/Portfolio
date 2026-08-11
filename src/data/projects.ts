// ============================================================================
// PROYECTOS — agrega un proyecto nuevo agregando un objeto a este arreglo
// ============================================================================
// No necesitas crear ningún componente nuevo para agregar un proyecto.
// Solo copia un objeto existente, cambia los valores, y guarda una imagen
// en src/assets/projects/.
//
// Notas rápidas:
// - Si un proyecto no tiene demo, omite "demoUrl" y el botón se oculta solo.
// - Si un proyecto no tiene repo público, omite "repoUrl" y pasa lo mismo.
// - Pon "featured: true" en como máximo un proyecto para destacarlo arriba
//   de la cuadrícula normal, con una tarjeta más grande.
// - "status" acepta: "completed" | "in-progress" | "archived"

import type { Project } from "../types";
import placeholderFeatured from "../assets/projects/placeholder-featured.svg";
import placeholder01 from "../assets/projects/placeholder-01.svg";
import placeholder02 from "../assets/projects/placeholder-02.svg";
import placeholder03 from "../assets/projects/placeholder-03.svg";

export const projects: Project[] = [
  {
    id: "project-featured",
    // TODO: reemplaza con el nombre real de tu proyecto principal
    name: "Nombre del Proyecto Destacado",
    description:
      "Descripción breve del proyecto: qué problema resuelve, para quién, y qué lo hace interesante técnicamente. Dos o tres frases son suficientes.",
    image: placeholderFeatured,
    imageAlt: "Captura de pantalla del proyecto destacado (placeholder)",
    technologies: ["React", "TypeScript", "Node.js", "PostgreSQL"],
    status: "in-progress",
    demoUrl: "https://tu-demo.vercel.app",
    repoUrl: "https://github.com/tu-usuario/tu-repo",
    features: [
      "Autenticación de usuarios",
      "API REST documentada",
      "Panel de administración",
      "Diseño responsive",
    ],
    featured: true,
  },
  {
    id: "project-1",
    // TODO: reemplaza con el nombre real
    name: "Proyecto Uno",
    description:
      "Descripción breve de este proyecto y el problema que resuelve.",
    image: placeholder01,
    imageAlt: "Captura de pantalla del Proyecto Uno (placeholder)",
    technologies: ["React", "TypeScript", "CSS"],
    status: "completed",
    demoUrl: "https://tu-demo-uno.vercel.app",
    repoUrl: "https://github.com/tu-usuario/proyecto-uno",
    features: ["Característica principal 1", "Característica principal 2"],
  },
  {
    id: "project-2",
    // TODO: reemplaza con el nombre real
    name: "Proyecto Dos",
    description:
      "Descripción breve de este proyecto. Este ejemplo no tiene demo pública, así que el botón de demo se oculta automáticamente.",
    image: placeholder02,
    imageAlt: "Captura de pantalla del Proyecto Dos (placeholder)",
    technologies: ["Python", "FastAPI", "SQLite"],
    status: "completed",
    // demoUrl omitido a propósito: el botón "Ver demo" no se mostrará
    repoUrl: "https://github.com/tu-usuario/proyecto-dos",
    features: ["Característica principal 1", "Característica principal 2"],
  },
  {
    id: "project-3",
    // TODO: reemplaza con el nombre real
    name: "Proyecto Tres",
    description:
      "Descripción breve de este proyecto archivado, usado aquí solo como ejemplo de estado.",
    image: placeholder03,
    imageAlt: "Captura de pantalla del Proyecto Tres (placeholder)",
    technologies: ["Node.js", "NestJS", "Docker"],
    status: "archived",
    demoUrl: "https://tu-demo-tres.vercel.app",
    repoUrl: "https://github.com/tu-usuario/proyecto-tres",
    features: ["Característica principal 1", "Característica principal 2"],
  },
];
