# ChangeVerse Deployment Guide

## Overview

This guide covers deploying ChangeVerse to production environments using Docker and cloud platforms.

## Prerequisites

- Docker 20+ and Docker Compose
- Node.js 20+ (for local development)
- PostgreSQL 15+ (managed service recommended for production)
- Cloud platform account (GKE, AKS, or OpenShift)
- Domain name and SSL certificate (for production)

## Quick Start (Docker Compose)

### 1. Clone and Setup

```bash
git clone <repository-url>
cd ITSM-Webbase
```

### 2. Environment Configuration

Create environment files from examples:

```bash
# Backend
cp backend/.env.example backend/.env
# Edit backend/.env with your configuration

# Frontend
cp frontend/.env.example frontend/.env
# Edit frontend/.env with your configuration
```

### 3. Start Services

```bash
# Install dependencies
npm run install:all

# Start with Docker Compose
docker-compose up -d

# Wait for PostgreSQL to be ready, then run migrations and seeds
npm run db:migrate
npm run db:seed
```

### 4. Access Application

- Frontend: http://localhost:3000
- Backend API: http://localhost:3001
- API Docs: http://localhost:3001/api/docs

Default login: `admin@changeverse.local` / `Admin123!`

## Production Deployment

### Option 1: Google Cloud (GKE)

#### 1. Prepare GKE Cluster

```bash
# Create GKE cluster
gcloud container clusters create changeverse-cluster \
  --num-nodes=3 \
  --machine-type=n1-standard-2 \
  --region=asia-southeast1

# Get credentials
gcloud container clusters get-credentials changeverse-cluster
```

#### 2. Deploy PostgreSQL (Cloud SQL)

```bash
# Create Cloud SQL instance
gcloud sql instances create changeverse-db \
  --database-version=POSTGRES_15 \
  --tier=db-n1-standard-2 \
  --region=asia-southeast1

# Create database
gcloud sql databases create changeverse_db --instance=changeverse-db

# Create user
gcloud sql users create changeverse \
  --instance=changeverse-db \
  --password=<secure-password>
```

#### 3. Create Kubernetes Secrets

```bash
kubectl create secret generic changeverse-secrets \
  --from-literal=database-url='postgresql://changeverse:<password>@<cloud-sql-ip>:5432/changeverse_db' \
  --from-literal=jwt-secret='<your-jwt-secret>'
```

#### 4. Deploy Application

Create `k8s/deployment.yaml`:

```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: changeverse-backend
spec:
  replicas: 3
  selector:
    matchLabels:
      app: changeverse-backend
  template:
    metadata:
      labels:
        app: changeverse-backend
    spec:
      containers:
      - name: backend
        image: gcr.io/<project-id>/changeverse-backend:latest
        ports:
        - containerPort: 3001
        env:
        - name: DATABASE_URL
          valueFrom:
            secretKeyRef:
              name: changeverse-secrets
              key: database-url
        - name: JWT_SECRET
          valueFrom:
            secretKeyRef:
              name: changeverse-secrets
              key: jwt-secret
---
apiVersion: apps/v1
kind: Deployment
metadata:
  name: changeverse-frontend
spec:
  replicas: 3
  selector:
    matchLabels:
      app: changeverse-frontend
  template:
    metadata:
      labels:
        app: changeverse-frontend
    spec:
      containers:
      - name: frontend
        image: gcr.io/<project-id>/changeverse-frontend:latest
        ports:
        - containerPort: 80
```

Apply deployment:

```bash
kubectl apply -f k8s/deployment.yaml
kubectl apply -f k8s/service.yaml
kubectl apply -f k8s/ingress.yaml
```

#### 5. Run Migrations

```bash
kubectl exec -it <backend-pod> -- npm run migration:run
kubectl exec -it <backend-pod> -- npm run seed
```

### Option 2: Azure (AKS)

```bash
# Create resource group
az group create --name changeverse-rg --location southeastasia

# Create AKS cluster
az aks create \
  --resource-group changeverse-rg \
  --name changeverse-aks \
  --node-count 3 \
  --node-vm-size Standard_D2s_v3

# Create Azure Database for PostgreSQL
az postgres server create \
  --resource-group changeverse-rg \
  --name changeverse-db \
  --location southeastasia \
  --admin-user changeverse \
  --admin-password <secure-password> \
  --sku-name GP_Gen5_2

# Follow similar deployment steps as GKE
```

### Option 3: Red Hat OpenShift

```bash
# Login to OpenShift
oc login <openshift-url>

# Create new project
oc new-project changeverse

# Deploy from Docker images
oc new-app --docker-image=<your-registry>/changeverse-backend:latest
oc new-app --docker-image=<your-registry>/changeverse-frontend:latest

# Expose services
oc expose svc/changeverse-frontend
```

## CI/CD Pipeline

### GitHub Actions Example

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy ChangeVerse

on:
  push:
    branches: [main]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3

      - name: Build Backend
        run: |
          cd backend
          docker build -t gcr.io/${{ secrets.GCP_PROJECT }}/changeverse-backend:${{ github.sha }} .

      - name: Build Frontend
        run: |
          cd frontend
          docker build -t gcr.io/${{ secrets.GCP_PROJECT }}/changeverse-frontend:${{ github.sha }} .

      - name: Push to GCR
        run: |
          echo ${{ secrets.GCP_SA_KEY }} | docker login -u _json_key --password-stdin https://gcr.io
          docker push gcr.io/${{ secrets.GCP_PROJECT }}/changeverse-backend:${{ github.sha }}
          docker push gcr.io/${{ secrets.GCP_PROJECT }}/changeverse-frontend:${{ github.sha }}

      - name: Deploy to GKE
        run: |
          gcloud container clusters get-credentials changeverse-cluster
          kubectl set image deployment/changeverse-backend backend=gcr.io/${{ secrets.GCP_PROJECT }}/changeverse-backend:${{ github.sha }}
          kubectl set image deployment/changeverse-frontend frontend=gcr.io/${{ secrets.GCP_PROJECT }}/changeverse-frontend:${{ github.sha }}
```

## Security Checklist

- [ ] Change all default passwords
- [ ] Use strong JWT secrets (32+ characters)
- [ ] Enable HTTPS/TLS with valid certificates
- [ ] Configure WAF (Web Application Firewall)
- [ ] Enable database encryption at rest
- [ ] Set up VPN/Private networking for database
- [ ] Configure CORS properly
- [ ] Enable rate limiting
- [ ] Set up logging and monitoring
- [ ] Configure backup strategy
- [ ] Enable 2FA for admin accounts
- [ ] Review and lock down firewall rules

## Monitoring

### Health Checks

- Backend: `GET /api/health`
- Metrics: `GET /api/health/metrics`

### Logging

Configure centralized logging:

```yaml
# Example with Fluentd
apiVersion: v1
kind: ConfigMap
metadata:
  name: fluentd-config
data:
  fluent.conf: |
    <source>
      @type forward
      port 24224
    </source>
    <match **>
      @type elasticsearch
      host elasticsearch.logging
      port 9200
    </match>
```

### Alerting

Set up alerts for:
- API response time > 2s
- Error rate > 5%
- Database connection failures
- Disk usage > 80%
- Memory usage > 85%

## Backup Strategy

### Database Backups

```bash
# Daily automated backup
0 2 * * * pg_dump -h <db-host> -U changeverse changeverse_db | gzip > /backups/changeverse_$(date +\%Y\%m\%d).sql.gz

# Retention: 30 days
find /backups -name "changeverse_*.sql.gz" -mtime +30 -delete
```

### Disaster Recovery

1. Keep offsite backups in different region
2. Test restore procedure monthly
3. Document RTO (Recovery Time Objective): 4 hours
4. Document RPO (Recovery Point Objective): 24 hours

## Performance Optimization

### Database

```sql
-- Create indexes for frequently queried fields
CREATE INDEX idx_changes_plan_start ON changes(plan_start);
CREATE INDEX idx_changes_service_status ON changes(service, status);
CREATE INDEX idx_changes_crq_id ON changes(crq_id);
```

### Caching

Configure Redis for session and query caching:

```yaml
REDIS_HOST=redis-cluster
REDIS_PORT=6379
CACHE_TTL=3600
```

### CDN

Configure CDN for static assets:
- CloudFlare
- Google Cloud CDN
- Azure CDN

## Scaling

### Horizontal Scaling

```bash
# Scale backend pods
kubectl scale deployment changeverse-backend --replicas=5

# Scale frontend pods
kubectl scale deployment changeverse-frontend --replicas=5

# Auto-scaling
kubectl autoscale deployment changeverse-backend --min=3 --max=10 --cpu-percent=70
```

### Database Scaling

- Enable read replicas for reporting queries
- Use connection pooling (PgBouncer)
- Consider partitioning for large tables

## Troubleshooting

### Common Issues

**Database Connection Errors**
```bash
# Check database connectivity
kubectl exec -it <backend-pod> -- nc -zv <db-host> 5432

# Check credentials
kubectl get secret changeverse-secrets -o yaml
```

**Pod Not Starting**
```bash
# Check logs
kubectl logs <pod-name>

# Describe pod
kubectl describe pod <pod-name>
```

**High Memory Usage**
```bash
# Check resource limits
kubectl top pods

# Adjust limits in deployment
resources:
  limits:
    memory: "2Gi"
  requests:
    memory: "1Gi"
```

## Support

For issues or questions:
- Check logs in `/var/log/changeverse/`
- Review API docs at `/api/docs`
- Contact IT Service & Operations team

## License

PROPRIETARY - Internal use only
