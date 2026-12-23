# Nikolai Lazovatskii Portfolio

React/Vite portfolio site with a production Docker image served by Nginx.

## Local Development

```bash
cd /Users/nicolas_ray/jobsWeb/portfolio/frontend
npm ci
npm run dev
```

Vite prints the local URL, usually `http://127.0.0.1:5173/`.

## Production Build

```bash
cd /Users/nicolas_ray/jobsWeb/portfolio/frontend
npm run lint
npm run build
npm run preview
```

The static production files are generated in `dist/`.

## Docker Compose

From the `portfolio` directory:

```bash
cd /Users/nicolas_ray/jobsWeb/portfolio
docker compose up --build -d
```

Open:

```text
http://localhost:3000
```

Use another host port if needed:

```bash
PORT=8080 docker compose up --build -d
```

Stop the container:

```bash
docker compose down
```

## Single Docker Container

From the `frontend` directory:

```bash
cd /Users/nicolas_ray/jobsWeb/portfolio/frontend
docker build -t nikolai-portfolio .
docker run -d --name nikolai-portfolio -p 3000:80 nikolai-portfolio
```

Health check:

```bash
curl http://localhost:3000/healthz
```

Stop/remove:

```bash
docker stop nikolai-portfolio
docker rm nikolai-portfolio
```

## VPS / Website Deployment Notes

The container listens on port `80` internally. Put it behind Nginx, Caddy, Traefik, Cloudflare Tunnel, or another reverse proxy and forward your public domain to the mapped host port.

The production Nginx config includes:

- SPA fallback to `index.html`
- long-lived immutable caching for hashed assets
- no-cache behavior for HTML
- gzip compression
- `/healthz` endpoint
- basic security headers and Content Security Policy
