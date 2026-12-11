# Hola Mundo - DevOps CI/CD

Aplicación web mínima creada con Node.js y Express para practicar CI/CD con GitHub Actions.

## Ejecutar localmente

```bash
npm ci
npm start
```

La aplicación queda disponible en `http://localhost:3000`.

## Pruebas

```bash
npm test
```

## Docker

```bash
docker build -t hola-mundo .
docker run --rm -p 3000:3000 hola-mundo
```

## Configuración de GitHub Actions

El workflow se ejecuta al hacer `push` a `main` y realiza:

1. Instalación de dependencias.
2. Ejecución de pruebas unitarias.
3. Construcción y publicación de la imagen en Docker Hub.
4. Activación del despliegue en Render mediante un Deploy Hook.

Configura estos secretos en **Settings → Secrets and variables → Actions**:

- `DOCKERHUB_USERNAME`: usuario de Docker Hub.
- `DOCKERHUB_TOKEN`: token de acceso de Docker Hub.
- `RENDER_DEPLOY_HOOK_URL`: URL del Deploy Hook de Render.

Para Render, crea un **Web Service** con Docker como entorno y copia su Deploy Hook desde
**Settings → Deploy Hook**.
