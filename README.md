# HIMS - Healthcare Information Management System

A full-stack starter HIMS platform with:

- **Node.js microservices backend** for:
  - Masters
  - OPD
  - IPD
  - Billing
  - Nursing Station
  - Lab
  - Pharmacy
  - Radiology
- **React + Redux frontend** with:
  - Sidebar navigation
  - Route-based modules
  - API integration per microservice
  - Clean and responsive CSS UI

## Project Structure

```
/backend
  /services
    /masters
    /opd
    /ipd
    /billing
    /nursing-station
    /lab
    /pharmacy
    /radiology
/frontend
```

## Backend Setup

```bash
cd backend
npm install
npm run start
```

Backend services run on:

- Masters: `4001`
- OPD: `4002`
- IPD: `4003`
- Billing: `4004`
- Nursing Station: `4005`
- Lab: `4006`
- Pharmacy: `4007`
- Radiology: `4008`

Each service exposes:

- `GET /health`
- `GET /api/<service-name>`
- `POST /api/<service-name>`

## Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on `http://localhost:5173`.

## Best Practices Implemented

- Functional React components with hooks
- Centralized Redux store with async thunks
- Feature-oriented folder structure
- Reusable UI components
- Basic validation and error states
- Service-specific API layer
- Consistent UI theme and responsive layout
