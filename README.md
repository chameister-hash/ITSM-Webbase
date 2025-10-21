# ChangeVerse

Full-stack Change Management reporting web application for IT Service & Operations.

## Overview

ChangeVerse consolidates Change Requests (CRQ), Implementation Windows, Freeze Periods, KPIs, and Incident linkage into a searchable, filterable, auditable, and exportable dashboard that supports bilingual (TH/EN) users and Asia/Bangkok (UTC+7) timezone.

## Features

- **Change Management Dashboard**: Track up to 100,000 CRQs/year with 36 months retention
- **Multi-Service Coverage**: PromptPay (ISO8583/ISO20022), CFR, NSW, ICS, Bulk Payment, APN, ATM Switching, Local Switching, PromptBiz, Web/Infra, Network/FW/F5/Storage/Exadata/ESXi/OPC
- **KPI Analytics**: Success Rate, Failed %, Backout %, Emergency %, Incident Linkage, Downtime Tracking
- **Change Calendar**: Week/Month views with freeze periods and conflict detection
- **Bilingual Support**: Thai/English UI and data fields
- **Timezone Support**: Asia/Bangkok (UTC+7) default
- **Export Capabilities**: Excel, CSV, PDF, PowerPoint reports
- **Cost Allocation**: Site-based distribution (SNT/DC) with validation
- **Role-Based Access Control**: Viewer, Reporter, Manager, Admin, Auditor roles
- **Audit Trail**: Immutable event logging for regulatory compliance
- **Smart Logic**: Freeze conflict detection, auto-tagging, peak-hour risk scoring

## Tech Stack

### Frontend
- React 18 with TypeScript
- Tailwind CSS for styling
- Recharts for analytics
- i18next for bilingual support
- React Query for state management
- Inter & Poppins fonts

### Backend
- NestJS (Node.js/TypeScript)
- PostgreSQL database
- TypeORM for ORM
- Passport for authentication
- Bull for job scheduling
- ExcelJS, jsPDF, pptxgenjs for exports

### Infrastructure
- Docker & Docker Compose
- PostgreSQL 15
- Node.js 20 LTS

## Quick Start

### Prerequisites
- Node.js 20+ and npm
- Docker & Docker Compose
- PostgreSQL 15 (or use Docker)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd ITSM-Webbase
```

2. Install dependencies:
```bash
npm run install:all
```

3. Set up environment variables:
```bash
# Copy example env files
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env

# Edit .env files with your configuration
```

4. Start with Docker (recommended):
```bash
# Start PostgreSQL and services
npm run docker:up

# Run migrations and seed data
npm run db:migrate
npm run db:seed
```

5. Start development servers:
```bash
npm run dev
```

The application will be available at:
- Frontend: http://localhost:3000
- Backend API: http://localhost:3001
- API Documentation: http://localhost:3001/api/docs

### Manual Setup (without Docker)

1. Start PostgreSQL on port 5432
2. Create database `changeverse_db`
3. Update `backend/.env` with database credentials
4. Run migrations: `npm run db:migrate`
5. Seed data: `npm run db:seed`
6. Start backend: `npm run dev --workspace=backend`
7. Start frontend: `npm run dev --workspace=frontend`

## Project Structure

```
ITSM-Webbase/
├── frontend/              # React frontend application
│   ├── src/
│   │   ├── components/    # Reusable UI components
│   │   ├── pages/         # Page components
│   │   ├── services/      # API client services
│   │   ├── hooks/         # Custom React hooks
│   │   ├── i18n/          # Bilingual translations
│   │   ├── types/         # TypeScript types
│   │   └── utils/         # Utility functions
│   └── package.json
├── backend/               # NestJS backend application
│   ├── src/
│   │   ├── modules/       # Feature modules
│   │   ├── entities/      # Database entities
│   │   ├── connectors/    # Data source connectors
│   │   ├── jobs/          # Scheduled jobs
│   │   └── utils/         # Utility functions
│   └── package.json
├── database/              # Database schemas and migrations
├── docker/                # Docker configuration
├── docs/                  # Documentation
└── package.json           # Root package.json
```

## Default Credentials (Seed Data)

After running seed, you can log in with:

- **Admin**: admin@changeverse.local / Admin123!
- **Manager**: manager@changeverse.local / Manager123!
- **Reporter**: reporter@changeverse.local / Reporter123!
- **Viewer**: viewer@changeverse.local / Viewer123!

**⚠️ IMPORTANT: Change these credentials in production!**

## API Documentation

Interactive API documentation is available at:
- Swagger UI: http://localhost:3001/api/docs
- OpenAPI JSON: http://localhost:3001/api/docs-json

## Deployment

See full documentation for cloud deployment (GKE/Openshift/AKS) instructions.

Health endpoint: `GET /health`
Metrics endpoint: `GET /metrics`

## License

PROPRIETARY - Internal use only. All rights reserved.
