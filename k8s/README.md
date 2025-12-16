# Deploy to k3s / k3d

This folder contains Kubernetes manifests to run the frontend and backend on a k3s (or k3d) cluster.

## Files

- `namespace.yaml` — namespace `insa-devops`
- `backend-deployment.yaml` — Deployment + Service for backend (port 8080)
- `frontend-deployment.yaml` — Deployment + Service for frontend (port 80)
- `ingress.yaml` — Ingress routing `localhost`:
  - `/api` -> backend
  - `/` -> frontend

## Quick Deployment Steps

### 1. Build Docker Images

```bash
docker build -t taquin-backend:dev -f backend/Dockerfile backend
docker build -t taquin-frontend:dev -f frontend/Dockerfile frontend
```

### 2a. Using k3d (Recommended for Local Dev)

```bash
# Create cluster with port mapping for port 80
k3d cluster create mycluster -p "80:80@loadbalancer" --wait

# Load local images into the cluster
k3d image import --cluster mycluster taquin-backend:dev taquin-frontend:dev

# Apply manifests
kubectl apply -f k8s/
```

Then visit: http://localhost

### 2b. Using k3s (Direct Installation)

```bash
# Save images and import into k3s containerd
docker save taquin-backend:dev -o taquin-backend.tar
docker save taquin-frontend:dev -o taquin-frontend.tar
sudo k3s ctr images import taquin-backend.tar taquin-frontend.tar

# Apply manifests
kubectl apply -f k8s/

```

## Notes

- The manifests use images `taquin-backend:dev` and `taquin-frontend:dev`. Change them to a registry path if you push images to a registry.
- The ingress expects a Traefik ingress controller (k3s ships Traefik by default). If you disabled Traefik, either re-enable it or adapt `ingress.yaml` to your ingress controller.
- If you need environment variables for the backend (DB URLs, credentials), add a `ConfigMap`/`Secret` and mount or reference them in the backend deployment.

## Verify Deployment

```bash
# Check if pods are running
kubectl get pods -n insa-devops

# Check services
kubectl get svc -n insa-devops

# Check ingress
kubectl get ingress -n insa-devops

# View logs
kubectl logs -n insa-devops -l app=taquin-backend
kubectl logs -n insa-devops -l app=taquin-frontend
```

## Clean Up

```bash
# Delete all resources
kubectl delete -f k8s/

# For k3d, delete the cluster
k3d cluster delete mycluster
```
