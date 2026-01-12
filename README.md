# TripCraft - Smart Travel Planner

TripCraft is a production-grade travel planning application built with React, TypeScript, Node.js, and PostgreSQL. It features a drag-and-drop itinerary builder, place discovery, and budget tracking.

## Tech Stack

**Frontend:**
- React 19 + TypeScript + Vite
- Tailwind CSS v3 + shadcn/ui
- Zustand (Global State) + TanStack Query (Server State)
- @dnd-kit (Drag & Drop)
- Mapbox GL (Ready for integration)

**Backend:**
- Node.js + Express
- Prisma ORM
- PostgreSQL
- JWT Authentication

## Features implemented

- **Place Discovery**: Browse popular places (mocked) with filterable lists.
- **Itinerary Builder**: Drag and drop places between "Saved" and specific Days.
- **Responsive Layout**: Sidebar navigation and clean UI.

## Getting Started

### Prerequisites
- Node.js (v18+)
- PostgreSQL Database (e.g. Supabase, Neon, or local)

### Backend Setup

1. Navigate to backend:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Configure Environment:
   Create `.env` with:
   ```env
   DATABASE_URL="postgresql://user:password@localhost:5432/tripcraft"
   JWT_SECRET="your-secret-key"
   PORT=3000
   ```
4. Run Migrations (requires DB connection):
   ```bash
   npx prisma migrate dev
   ```
5. Start Server:
   ```bash
   npm run dev
   ```

### Frontend Setup

1. Navigate to frontend:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start Dev Server:
   ```bash
   npm run dev
   ```
4. Open [http://localhost:5173](http://localhost:5173)

## Architecture

The project follows a feature-based folder structure for scalability:
- `src/features/*`: Contains domain logic (Itinerary, Discovery).
- `src/components/ui`: Reusable primitives (Button, Card).
- `src/lib`: Core utilities (API client, QueryClient).
