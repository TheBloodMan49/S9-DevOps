# Taquin Game - DevOps Project

This project contains a full-stack Taquin game with a Spring Boot backend, Angular frontend, and monitoring stack. It can be deployed using Docker Compose or Kubernetes (implementation of choice is k3s/k3d).

## Project Structure

```
.
├── backend/          # Spring Boot backend (Java)
├── frontend/         # Angular frontend
├── k8s/              # Kubernetes manifests
├── monitor/          # Monitoring configuration (Prometheus + Grafana)
├── compose.yml       # Local development with Docker Compose
├── compose-prod.yml  # Production deployment with registry images
└── compose-monit.yml # Monitoring stack
```

## Prerequisites

- Docker and Docker Compose
- (Optional) kubectl and k3d/k3s for Kubernetes deployment
- (Optional) Node.js and Maven for local development

---

## Completed devops steps (course requirements)

### Backend

Required :

- [X] Code convention (Checkstyle)
- [X] Linting (Spotbugs)
- [X] Code coverage (unit tests)

Optional :

- [X] Security analysis (OWASP)
- [ ] Performance tests

### Frontend

Required :

- [X] E2E tests (Cypress)
- [X] Code convention and linting(ESLint)
- [X] Code coverage (Cypress)
- [X] Security analysis (npm audit)

### CI

Required :

- [X] Build the services on each commit
- [X] Run backend tests

Optional :

- [X] Run frontend tests (Cypress)
- [X] Check for leaked secrets (Gitleaks)
- [X] Run frontend security audit (npm audit)
- [X] Run backend security audit (OWASP)

### CD

Required :

- [X] Dockerfiles for backend and frontend
- [X] Nginx reverse proxy for frontend to backend communication (only in Docker deployments)
- [X] On CI success, push images to GitLab Container Registry

Optional :

- [X] K8s ingress for k8s deployments (using traefik)
- [X] Push images only for commits on the main branch

### Deploy

Required :

- [X] K8s manifests for backend and frontend

Optional :

- [ ] Authentication (with keycloak or other)
- [ ] Persistent storage for the backend
- [ ] Shadow deployments

### Operate

Optional :

- [X] Canary testing (kinda possible right now using compose-prod.yml and compose.yml for latest stable vs bleeding edge images)
- [ ] A/B deployment
- [ ] Redundancy in k8s
- [ ] Chaos engineering (using litmus, chaoskube or other)

### Monitor

Required :

- [X] Monitoring stack with Prometheus and Grafana in docker compose (compose-monit.yml).

Optional :

- [ ] Log processing (Loki)
- [ ] Using logged data to enhance A/B testing

## Running with Docker Compose

### Option 1: Local Development (Build from Source)

Build and run the application using local source code:

```bash
docker compose -f compose.yml up --build
```

This will:
- Build the frontend from `./frontend`
- Build the backend from `./backend`
- Expose the frontend on http://localhost:80

To stop:
```bash
docker compose -f compose.yml down
```

### Option 2: Production (Using CI-Built Images)

Run the application using pre-built images from the GitLab registry (pushed by CI):

```bash
docker compose -f compose-prod.yml up
```

This pulls images from:
- `gitlab.insa-rennes.fr:5050/devops-2025/devops_mohamed-allay_paul-gasnier_kevin-tollemer/frontend:latest`
- `gitlab.insa-rennes.fr:5050/devops-2025/devops_mohamed-allay_paul-gasnier_kevin-tollemer/backend:latest`

**Note:** You may need to authenticate with the GitLab registry:
```bash
docker login gitlab.insa-rennes.fr:5050
```

To stop:
```bash
docker compose -f compose-prod.yml down
```

---

## Running the Monitoring Stack

The monitoring stack includes Prometheus (metrics) and Grafana (dashboards).

### Start Monitoring

```bash
docker compose -f compose-monit.yml up -d
```

### Access Services

- **Prometheus**: http://localhost:9090
- **Grafana**: http://localhost:3000
  - Default credentials: `admin` / `admin` (change on first login)

### Configuration

- Prometheus config: `monitor/prometheus/config/prometheus.yaml`
- Grafana dashboards: `monitor/grafana/dashboards/`
- Data persistence: `monitor/prometheus/data/` and `monitor/grafana/config/`

### Stop Monitoring

```bash
docker compose -f compose-monit.yml down
```

---

## Running with Kubernetes (k3s/k3d)

### Quick Start with k3d

1. **Create k3d cluster with port mapping**:

```bash
k3d cluster create mycluster -p "80:80@loadbalancer" --wait
```

2. **Create namespace and registry secret**:

First, create the namespace:

```bash
kubectl apply -f k8s/1-namespace.yaml
```

Then create the secret:

If you are already logged in to the GitLab registry using `docker login`, you can import your existing Docker credentials:

```bash
kubectl create secret generic gitlab-registry-secret \
  --from-file=.dockerconfigjson=$HOME/.docker/config.json \
  --type=kubernetes.io/dockerconfigjson \
  -n insa-devops
```

OR you can create the secret directly inside Kubernetes:

```bash
kubectl create secret docker-registry gitlab-registry-secret \
  --docker-server=gitlab.insa-rennes.fr:5050 \
  --docker-username=<YOUR_USERNAME> \
  --docker-password=<YOUR_ACCESS_TOKEN> \
  --docker-email=<YOUR_EMAIL> \
  -n insa-devops
```

**Note:** Replace the placeholders with your GitLab credentials. You can generate an access token at: https://gitlab.insa-rennes.fr/-/profile/personal_access_tokens with `read_registry` scope.

**Alternative method (using existing docker credentials):**

If you've already logged in with `docker login gitlab.insa-rennes.fr:5050`, you can create the secret from your docker config:

```bash
kubectl create secret generic gitlab-registry-secret \
  --from-file=.dockerconfigjson=$HOME/.docker/config.json \
  --type=kubernetes.io/dockerconfigjson \
  -n insa-devops
```

3. **Deploy to Kubernetes**:

```bash
kubectl apply -f k8s/
```

4. **Access the application**:

Visit http://localhost

### Verify Deployment

```bash
# Check pods
kubectl get pods -n insa-devops

# Check services
kubectl get svc -n insa-devops

# Check ingress
kubectl get ingress -n insa-devops

# View logs
kubectl logs -n insa-devops -l app=taquin-backend
kubectl logs -n insa-devops -l app=taquin-frontend
```

### Clean Up

```bash
# Delete all k8s resources
kubectl delete -f k8s/

# Delete k3d cluster
k3d cluster delete mycluster
```

### Troubleshooting Kubernetes Deployment

**Image pull errors (ImagePullBackOff / ErrImagePull):**

1. **Verify the secret was created correctly:**
```bash
kubectl get secret gitlab-registry-secret -n insa-devops
kubectl describe secret gitlab-registry-secret -n insa-devops
```

2. **Test registry authentication manually:**
```bash
docker login gitlab.insa-rennes.fr:5050
docker pull gitlab.insa-rennes.fr:5050/devops-2025/devops_mohamed-allay_paul-gasnier_kevin-tollemer/backend:k8s
```

3. **Verify images exist in the registry:**
   - Visit https://gitlab.insa-rennes.fr/devops-2025/devops_mohamed-allay_paul-gasnier_kevin-tollemer/container_registry
   - Check that `:k8s` tag exists for both frontend and backend
   - If not, trigger CI pipeline on main branch to build images

4. **Recreate the secret with correct credentials:**
```bash
kubectl delete secret gitlab-registry-secret -n insa-devops
kubectl create secret docker-registry gitlab-registry-secret \
  --docker-server=gitlab.insa-rennes.fr:5050 \
  --docker-username=<YOUR_USERNAME> \
  --docker-password=<YOUR_PERSONAL_ACCESS_TOKEN> \
  --docker-email=<YOUR_EMAIL> \
  -n insa-devops
```

**Note:** Make sure to use a Personal Access Token (not your GitLab password) with `read_registry` scope.

5. **Check pod events for detailed error:**
```bash
kubectl describe pod -n insa-devops -l app=taquin-backend
```

---

## Development

### Backend (Spring Boot)

```bash
cd backend
mvn spring-boot:run
```

Backend runs on http://localhost:8080
API endpoints available at `/api/`

### Frontend (Angular)

```bash
cd frontend
npm install
npm run start
```

Frontend runs on http://localhost:4200

---

## Architecture

### Docker compose

The frontend contains Nginx, static frontend files, and a reverse proxy configuration to communicate with the backend API.

### Kubernetes

The Kubernetes deployment uses an Ingress resource (with Traefik) to route traffic to the frontend and backend services.
Caddy is used to serve the frontend static files.

The frontend waits for the backend service to be available before starting, so expect a short delay on initial deployment.
