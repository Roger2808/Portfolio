# Portafolio — Roger Monterroso

Portafolio personal construido como Single Page Application. Su objetivo es servir como presentación profesional y, sobre todo, como escaparate de proyectos: agregar un proyecto nuevo es tan simple como agregar un objeto a un archivo de datos, sin tocar componentes.

## Tabla de contenidos

- [Tecnologías utilizadas](#tecnologías-utilizadas)
- [Estructura del proyecto](#estructura-del-proyecto)
- [Instalación](#instalación)
- [Ejecución local](#ejecución-local)
- [Build de producción](#build-de-producción)
- [Ejecución con Docker](#ejecución-con-docker)
- [Despliegue en Vercel](#despliegue-en-vercel)
- [Dónde modificar tu información personal](#dónde-modificar-tu-información-personal)
- [Dónde agregar proyectos nuevos](#dónde-agregar-proyectos-nuevos)
- [Dónde modificar la paleta de colores](#dónde-modificar-la-paleta-de-colores)
- [Dónde agregar o quitar tecnologías (skills)](#dónde-agregar-o-quitar-tecnologías-skills)
- [Accesibilidad](#accesibilidad)
- [Linting](#linting)

## Tecnologías utilizadas

- **React 19** + **TypeScript**
- **Vite** como bundler y servidor de desarrollo
- **CSS puro** con variables (custom properties) — sin Tailwind, sin Bootstrap
- **ESLint** (flat config) para calidad de código
- **Docker** (opcional) para contenerización

## Estructura del proyecto

```
src/
├── assets/
│   └── projects/          # Imágenes/screenshots de proyectos (placeholders incluidos)
├── components/
│   ├── Navbar/
│   ├── Hero/
│   ├── About/
│   ├── Skills/
│   ├── Projects/
│   │   ├── Projects.tsx     # Sección completa (destacado + grid)
│   │   └── ProjectCard.tsx  # Tarjeta reutilizable para cada proyecto
│   ├── Contact/
│   └── Footer/
│       (cada carpeta tiene su Componente.tsx y Componente.css)
├── data/
│   ├── profile.ts          # Tu nombre, rol, bio, enlaces sociales
│   ├── skills.ts           # Tecnologías, agrupadas por categoría
│   └── projects.ts         # Todos los proyectos (el archivo más importante)
├── types/
│   └── index.ts            # Tipos compartidos (Project, Skill, Profile...)
├── styles/
│   ├── variables.css       # Tokens de diseño: colores, tipografía, espaciado
│   └── global.css          # Reset, utilidades compartidas, botones, tags
├── hooks/
│   └── useReveal.ts        # Hook para la animación sutil de aparición
├── App.tsx                 # Composición de todas las secciones
└── main.tsx                # Punto de entrada
```

La regla general: **componentes** (cómo se ve), **datos** (qué se muestra) y **tipos** (qué forma tiene) están completamente separados. Casi todo lo que vas a querer cambiar día a día vive en `src/data/`.

## Instalación

Requisitos: Node.js 20 o superior.

```bash
npm install
```

## Ejecución local

```bash
npm run dev
```

Esto levanta el servidor de desarrollo de Vite (por defecto en `http://localhost:5173`) con recarga en caliente.

## Build de producción

```bash
npm run build
```

Genera los archivos estáticos optimizados en `dist/`. Puedes previsualizar ese build con:

```bash
npm run preview
```

## Ejecución con Docker

Docker es completamente opcional; el proyecto funciona sin él. Si quieres probarlo:

```bash
docker compose up --build
```

El sitio quedará disponible en `http://localhost:8080`. Internamente, el `Dockerfile` hace un build multi-stage: compila el proyecto con Node y luego lo sirve como archivos estáticos con Nginx.

## Despliegue en Vercel

El proyecto es un frontend 100% estático, sin backend ni variables de entorno necesarias.

1. Sube el repositorio a GitHub.
2. En Vercel, elige "Import Project" y selecciona el repositorio.
3. Vercel detecta automáticamente que es un proyecto Vite. Configuración por defecto:
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Despliega. No necesitas configurar nada adicional.

## Dónde modificar tu información personal

Todo lo relacionado a ti (nombre, rol, frase del hero, bio, enlaces sociales) está centralizado en:

```
src/data/profile.ts
```

Cada campo tiene un comentario `// TODO:` indicando qué reemplazar. Ejemplo:

```ts
export const profile: Profile = {
  name: "Roger Monterroso",
  role: "Software Developer",
  tagline: "Construyo aplicaciones web, APIs y soluciones de software...",
  social: {
    github: "https://github.com/tu-usuario",
    linkedin: "https://linkedin.com/in/tu-usuario",
    email: "tu-correo@ejemplo.com",
  },
  // ...
};
```

Cambiar este archivo actualiza automáticamente el Navbar, el Hero, la sección About, Contact y el Footer.

## Dónde agregar proyectos nuevos

Todos los proyectos viven en:

```
src/data/projects.ts
```

Para agregar uno nuevo, copia un objeto existente y edítalo. No necesitas crear ningún componente:

```ts
{
  id: "mi-nuevo-proyecto",
  name: "Nombre del proyecto",
  description: "Qué hace y qué problema resuelve.",
  image: miImagen,              // importa la imagen desde src/assets/projects/
  imageAlt: "Descripción de la captura",
  technologies: ["React", "Node.js"],
  status: "completed",          // "completed" | "in-progress" | "archived"
  demoUrl: "https://...",       // opcional: si lo omites, el botón "Ver demo" se oculta
  repoUrl: "https://github.com/...", // opcional: si lo omites, el botón "Repositorio" se oculta
  features: ["Característica 1", "Característica 2"],
  featured: false,               // true para destacarlo arriba de la cuadrícula
}
```

Notas:

- Solo debería haber **un** proyecto con `featured: true` a la vez (es el que se muestra en tamaño grande arriba de la cuadrícula).
- Las imágenes van en `src/assets/projects/`. Se incluyen 4 SVG de placeholder para que el sitio funcione desde el primer momento; reemplázalas por tus propios screenshots (formato recomendado: 800×500 o proporción similar, `.png`, `.jpg` o `.webp`).

## Dónde modificar la paleta de colores

Todos los colores, tipografías y espaciados son variables CSS definidas en:

```
src/styles/variables.css
```

```css
:root {
  --color-background: #121316;
  --color-surface: #1b1d21;
  --color-text: #eceef0;
  --color-text-muted: #9ba0a8;
  --color-accent: #7fb0c9;       /* acento principal */
  --color-accent-warm: #c9a876;  /* acento secundario, solo para el proyecto destacado */
  /* ... */
}
```

Cambiar estos valores actualiza la apariencia de todo el sitio, ya que ningún componente usa colores "hardcodeados" fuera de este archivo.

## Dónde agregar o quitar tecnologías (skills)

```
src/data/skills.ts
```

Es un arreglo plano; cada tecnología es `{ name, category }`. Las categorías válidas son `"frontend"`, `"backend"`, `"databases"` y `"tools"`. Agregar o quitar una tecnología no requiere tocar ningún componente.

## Accesibilidad

- HTML semántico (`header`, `nav`, `main`, `section`, `footer`, `article`).
- Enlace "saltar al contenido" para usuarios de teclado.
- Estados de foco visibles (`:focus-visible`) en toda la interfaz.
- Texto alternativo en todas las imágenes.
- Animaciones respetan `prefers-reduced-motion`.
- Contraste de color pensado para cumplir con niveles AA sobre fondo oscuro.

## Linting

```bash
npm run lint
```

Usa ESLint con soporte para TypeScript y reglas de React Hooks / React Refresh.

---

Este es un punto de partida funcional y sin sobreingeniería. La idea es que puedas empezar a personalizarlo hoy mismo y mejorarlo poco a poco.
