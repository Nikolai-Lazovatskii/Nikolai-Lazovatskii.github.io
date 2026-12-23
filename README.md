# Portfolio Deployment

Source of <https://nikolai-lazovatskii.github.io/>.

Every push to `main` publishes the site through `.github/workflows/pages.yml`.

## Local production run

```bash
docker compose up --build -d
```

Default URL:

```text
http://localhost:3000
```

Change the public port:

```bash
PORT=8080 docker compose up --build -d
```

Health check:

```bash
curl http://localhost:3000/healthz
```

Stop:

```bash
docker compose down
```

## VPS deployment (optional)

Besides `pages.yml`, the repository contains two workflows:

- `.github/workflows/ci.yml` checks pull requests and pushes with `npm ci`, `npm run lint`, `npm run build`, and a Docker image build.
- `.github/workflows/deploy.yml` repeats the checks and deploys to the VPS only after they pass.

The VPS deploy is started manually from the GitHub Actions tab.

### VPS requirements

Install these on the server:

- Docker
- Docker Compose plugin
- rsync

The SSH user must be able to run `docker compose up --build -d` in the deploy directory.

### GitHub secrets

Add these in GitHub: `Settings` -> `Secrets and variables` -> `Actions`.

Required:

```text
VPS_HOST      server IP or domain
VPS_SSH_KEY   private SSH key for deployment
```

Optional:

```text
VPS_USER      SSH user, default: root
VPS_PORT      SSH port, default: 22
DEPLOY_PATH   server folder, default: /opt/nikolai-portfolio
APP_PORT      public app port, default: 3000
```

The deploy workflow uploads the project to `DEPLOY_PATH`, rebuilds the Docker image on the server, restarts the container, and checks:

```bash
curl http://127.0.0.1:3000/healthz
```

If `APP_PORT` is changed, the health check uses that port.
