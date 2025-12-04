# FuelEU Maritime Compliance Platform

## Overview
This project is a Full-Stack application for managing Fuel EU Maritime compliance. It includes a Dashboard for Routes, Comparison, Banking, and Pooling.

## Architecture
The project follows **Hexagonal Architecture (Ports & Adapters)** to ensure separation of concerns.

### Backend (`/backend`)
- **Core**: Domain entities and Application logic (Services).
- **Ports**: Interfaces for Repositories.
- **Adapters**:
  - **Inbound**: Express Controllers.
  - **Outbound**: PostgreSQL Repositories.
- **Infrastructure**: Database connection and Server setup.

### Frontend (`/frontend`)
- **Adapters/UI**: React Components (Tabs).
- **Infrastructure**: API Client (Axios).

## Setup & Run

### Prerequisites
- Node.js
- PostgreSQL

### Backend
1. Navigate to `/backend`.
2. Install dependencies: `npm install`.
3. Configure `.env` (default: `postgres://postgres:postgres@localhost:5432/fueleu`).
4. Initialize DB: `npx ts-node src/infrastructure/initDb.ts`.
5. Run server: `npx ts-node src/index.ts`.

### Frontend
1. Navigate to `/frontend`.
2. Install dependencies: `npm install`.
3. Run dev server: `npm run dev`.

## Testing
- Backend: `npm test` (requires Jest setup).
- Frontend: `npm test` (requires Vitest setup).

## Screenshots

### Routes Tab
![Routes Tab](Screenshots/routes_tab.png)

### Compare Tab
![Compare Tab](Screenshots/compare_tab.png)

### Banking Tab
![Banking Tab](Screenshots/banking_tab.png)

### Pooling Tab
![Pooling Tab](Screenshots/pooling_tab.png)
