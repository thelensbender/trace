# Trace

Real-time campus bus tracking — see where the bus actually is, instead of guessing.

Trace simulates and broadcasts live bus positions on campus routes, so students can check if a bus is coming instead of waiting blind. Built to start on one campus, with the name and structure left generic enough to extend to others later.

## Status

🚧 Active build — core simulation and live map are working end-to-end. Stop-level ETA and UI polish in progress.

## Tech Stack

* Frontend: Next.js + TypeScript
* Map: Leaflet + OpenStreetMap (free, open-source)
* Backend: Node.js + Socket.io (real-time push)
* State: In-memory for v1 — no database yet

## Why two separate apps

Next.js handles request/response — a page loads, runs code, sends a response, done. It's not built to run a continuous background process.

The bus simulation needs to run 24/7, ticking forward bus positions every few seconds, independent of whether anyone's looking. That needs a long-running process — which is what the Node.js + Socket.io backend is for.

So:

* `backend/` — runs continuously, simulates bus movement, broadcasts positions over WebSockets
* `frontend/` — Next.js app, renders the Leaflet map, listens for live updates

## Project Structure

```
trace/
├── backend/
│   ├── routes.js       # segment-based route data — real campus coordinates, stop metadata
│   ├── simulation.js   # trip engine — movement, stop detection, ETA/progress calculation
│   ├── server.js       # Socket.io setup, multi-bus lifecycle, broadcasts updates
│   └── package.json
└── frontend/
    ├── src/app/
    ├── src/components/  # BusMap, DynamicMap (SSR-safe Leaflet wrapper)
    └── package.json
```

## How it works

* Routes are built from small, reusable **segments** (e.g. Gate↔SUB, SUB↔Hall) that chain together into full trips — not hardcoded end-to-end paths
* Each simulated bus moves using real distance (Haversine, via `geolib`) and linear interpolation, not naive time-based guessing — so it correctly handles uneven stop spacing and mid-tick stop crossings
* Buses pause 20–60s at real stops, then resume automatically
* Multiple buses run simultaneously, each with its own route, direction, and lifecycle (buses can be added/removed dynamically)
* Position, route, and ETA are broadcast per-bus over Socket.io (`busUpdate-{id}`, `busRoute-{id}`, `busList`) — every connected client sees the same state, since the server is the single source of truth

## Roadmap

**Core engine (done)**

* [x] Real campus route coordinates, both directions
* [x] Simulation loop with correct stop detection
* [x] Live Socket.io broadcasting
* [x] Route + live bus marker(s) on Leaflet map
* [x] Multiple simultaneous buses, dynamic add/remove
* [x] Traveled/remaining polylines, end-of-route ETA

**Core UX (in progress)**

* [ ] Per-stop ETA + stop selector
* [ ] Bus list/picker UI
* [ ] Filter buses by route

**Product/App shell (not started)**

* [ ] Design the app UI (Google Stitch or similar) — landing/home screen, navigation, how the map fits into a broader layout
* [ ] Code the designed UI and embed `BusMap` as one piece inside it
* [ ] Decide app information architecture — map-first vs. home screen first, where stop selection/filtering lives
* [ ] Branding pass — logo, color scheme, typography
* [ ] Responsive layout for the full app shell

**Data/content**

* [ ] More real routes (Market, other halls)

**Ops**

* [ ] Deployment (backend on Render/Railway/Fly.io, frontend on Vercel)
