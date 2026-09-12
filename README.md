# Trace

Real-time campus bus tracking — see where the bus actually is, instead of guessing.

Trace simulates and broadcasts live bus positions on campus routes, so students can check if a bus is coming instead of waiting blind. Built to start on one campus, with the name and structure left generic enough to extend to others later.

## Status

🚧 Early build — stack is locked, project structure is being scaffolded.

## Tech Stack

- **Frontend:** Next.js
- **Map:** Leaflet + OpenStreetMap (free, open-source)
- **Backend:** Node.js + Socket.io (real-time push)
- **State:** In-memory for v1 — no database yet

## Why two separate apps

Next.js handles request/response — a page loads, runs code, sends a response, done. It's not built to run a continuous background process.

The bus simulation needs to run 24/7, ticking forward bus positions every few seconds, independent of whether anyone's looking. That needs a long-running process — which is what the Node.js + Socket.io backend is for.

So:

- `backend/` — runs continuously, simulates bus movement, broadcasts positions over WebSockets

- `frontend/` — Next.js app, renders the Leaflet map, listens for live updates

## Project Structure

```
trace/
├── backend/
│   ├── routes.js       # predefined route arrays (lat/lng points)
│   ├── simulation.js   # trip engine — movement, stops, Haversine distance, lerp
│   ├── server.js       # Socket.io setup, broadcasts position updates
│   └── package.json
└── frontend/
    ├── app/
    ├── components/
    └── package.json
```

## Roadmap (v1)

- [ ] Plot a real campus route (lat/lng coordinates)
- [ ] Build the simulation loop (backend)
- [ ] Broadcast live positions over Socket.io
- [ ] Render the route + live bus marker on a Leaflet map (frontend)
- [ ] Polish: ETAs, multiple routes, multiple buses

## Getting Started

...

```bash
# backend
cd backend
npm install
node server.js

# frontend
cd frontend
npm install
npm run dev
```
