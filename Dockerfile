# ============================================================================
# Dockerfile — build multi-stage para producción
# ============================================================================
# Etapa 1: instala dependencias y genera el build estático con Vite.
# Etapa 2: sirve ese build estático con Nginx.
#
# Este Dockerfile es opcional: el proyecto funciona normalmente con
# npm install / npm run dev / npm run build sin necesidad de Docker.
# Se incluye por si prefieres contenerizar el despliegue en algún momento.

# ---- Etapa 1: build ----
FROM node:20-alpine AS build

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY . .
RUN npm run build

# ---- Etapa 2: servidor de producción ----
FROM nginx:1.27-alpine AS production

COPY --from=build /app/dist /usr/share/nginx/html

# Configuración mínima de Nginx para una SPA: cualquier ruta que no
# corresponda a un archivo estático cae en index.html (soporte de rutas
# del lado del cliente, si en el futuro agregas react-router).
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
