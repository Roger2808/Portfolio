// ============================================================================
// DATOS PERSONALES — MODIFICA ESTE ARCHIVO CON TU INFORMACIÓN REAL
// ============================================================================
// Este es el único lugar donde necesitas cambiar tu nombre, rol, textos
// del hero/about y enlaces sociales. Todas las secciones (Navbar, Hero,
// About, Contact, Footer) leen de aquí.

import type { Profile } from "../types";

export const profile: Profile = {
  // TODO: Reemplaza con tu nombre real
  name: "Roger Monterroso",

  // TODO: Reemplaza con tu rol/título profesional
  role: "Software Developer",

  // TODO: Frase corta que resume lo que haces (aparece en el Hero)
  tagline:
    "Construyo aplicaciones web, APIs y soluciones de software enfocadas en resolver problemas reales.",

  // TODO: Reemplaza con tu descripción real. Cada string es un párrafo.
  aboutParagraphs: [
    "Soy desarrollador de software enfocado en construir productos web sólidos, desde la interfaz hasta la API que los sostiene.",
    "Trabajo principalmente con TypeScript en todo el stack, priorizando código simple, mantenible y fácil de escalar sobre soluciones innecesariamente complejas.",
    "Me interesa resolver problemas reales: automatizar procesos, mejorar el rendimiento de aplicaciones existentes y diseñar APIs claras y bien documentadas.",
  ],

  // TODO: Lista corta de lo que estás aprendiendo actualmente
  currentlyLearning: ["Arquitectura de sistemas distribuidos", "Rust", "Infraestructura en AWS"],

  // TODO: Tipos de problemas que te interesa resolver (chips cortos)
  interests: ["APIs y backend", "Rendimiento web", "Automatización", "Herramientas para developers"],

  // TODO: Reemplaza con tus enlaces reales
  social: {
    github: "https://github.com/tu-usuario",
    linkedin: "https://linkedin.com/in/tu-usuario",
    email: "tu-correo@ejemplo.com",
  },

  // TODO (opcional): tu ciudad/país, se puede usar en Contact
  location: "Quetzaltenango, Guatemala",
};
