// ============================================================================
// TECNOLOGÍAS — agrega o elimina entradas de este arreglo libremente
// ============================================================================
// Cada tecnología es un objeto { name, category }. La categoría determina
// en qué columna de la sección Skills aparece. No necesitas tocar ningún
// componente para agregar o quitar una tecnología: solo edita esta lista.
//
// Categorías válidas: "frontend" | "backend" | "databases" | "tools"

import type { Skill } from "../types";

export const skills: Skill[] = [
  // Frontend
  { name: "React", category: "frontend" },
  { name: "TypeScript", category: "frontend" },
  { name: "JavaScript", category: "frontend" },
  { name: "HTML", category: "frontend" },
  { name: "CSS", category: "frontend" },
  { name: "Next.js", category: "frontend" },

  // Backend
  { name: "Node.js", category: "backend" },
  { name: "NestJS", category: "backend" },
  { name: "Python", category: "backend" },
  { name: "FastAPI", category: "backend" },

  // Databases
  { name: "PostgreSQL", category: "databases" },
  { name: "MySQL", category: "databases" },
  { name: "SQLite", category: "databases" },

  // Tools / Infrastructure
  { name: "Git", category: "tools" },
  { name: "Docker", category: "tools" },
  { name: "AWS", category: "tools" },
];

/** Etiquetas legibles para cada categoría, usadas como encabezado de columna. */
export const skillCategoryLabels: Record<Skill["category"], string> = {
  frontend: "Frontend",
  backend: "Backend",
  databases: "Databases",
  tools: "Tools / Infra",
};
