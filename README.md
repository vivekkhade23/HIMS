# HIMS - Healthcare Information Management System

A full-stack HIMS platform with Node.js microservices and a modern React + Redux UI.

## Features

- **Independent backend microservices** for:
  - Masters
  - OPD
  - IPD
  - Billing
  - Nursing Station
  - Lab
  - Pharmacy
  - Radiology
- **React frontend** with:
  - Professional sidebar navigation
  - Route-driven modules
  - Redux Toolkit async state management
  - Responsive healthcare-focused UI
  - Environment-based API integration for deployment

## Project Structure

```bash
/backend
  /services
/frontend
/preview
```

## Local Setup

### Backend

```bash
cd backend
npm install
npm run start
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on `http://localhost:5173`.

## Free Deployment Guide

### 1) Deploy Frontend to Vercel (Free)

1. Push repo to GitHub.
2. Import project in Vercel.
3. Set **Root Directory** to `frontend`.
4. Build command: `npm run build`
5. Output directory: `dist`
6. Add env var:
   - `VITE_API_BASE_URL=https://<your-backend-domain>`

`frontend/vercel.json` already includes SPA rewrites.

### 2) Deploy Backend to Render / Railway (Free tiers)

- Deploy each microservice as a separate Web Service from `backend/services/<service>`.
- Use start command: `npm run start`
- Assign public URLs and (optionally) create a gateway domain.
- Set that gateway/base URL in Vercel as `VITE_API_BASE_URL`.

## API Endpoints

Each service provides:

- `GET /health`
- `GET /api/<service-name>`
- `POST /api/<service-name>`

## Best Practices Included

- Reusable service registry to avoid duplicate config
- Feature-oriented Redux architecture
- Component reusability
- Responsive CSS and improved visual hierarchy
- Environment-safe API URL resolution
