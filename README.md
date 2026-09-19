# Trace

Real-time campus transit tracking — see where the bus and keke actually are, instead of guessing.

Trace simulates and broadcasts live vehicle positions on campus routes — buses and kekes (tricycles) — so students can check if a ride is coming instead of waiting blind. Built to start on one campus, with the name and structure left generic enough to extend to others later.

## Status

🚧 Active build — core simulation and live map are working end-to-end. Stop-level ETA and UI polish in progress.

## Tech Stack

* Frontend: Next.js + TypeScript
* Map: Leaflet + OpenStreetMap (free, open-source)
* Backend: Node.js + Socket.io (real-time push)
* State: In-memory for v1 — no database yet

## Why two separate apps

Next.js handles request/response — a page loads, runs code, sends a response, done. It's not built to run a continuous background process.

The vehicle simulation needs to run 24/7, ticking forward positions every few seconds, independent of whether anyone's looking. That needs a long-running process — which is what the Node.js + Socket.io backend is for.

So:

<<<<<<< HEAD
* `backend/` — runs continuously, simulates vehicle movement, broadcasts positions over WebSockets
=======
* `backend/` — runs continuously, simulates bus movement, broadcasts positions over WebSockets
>>>>>>> 3e7ac06ded0317d5b3b90a88e111e7ba7fe69b13
* `frontend/` — Next.js app, renders the Leaflet map, listens for live updates

## Project Structure

````
trace/
├── backend/
│   ├── routes.js       # segment-based route data — real campus coordinates, stop metadata
│   ├── simulation.js   # trip engine — movement, stop detection, ETA/progress calculation
<<<<<<< HEAD
│   ├── server.js       # Socket.io setup, multi-vehicle lifecycle, broadcasts updates
=======
│   ├── server.js       # Socket.io setup, multi-bus lifecycle, broadcasts updates
>>>>>>> 3e7ac06ded0317d5b3b90a88e111e7ba7fe69b13
│   └── package.json
└── frontend/
    ├── src/app/
    ├── src/components/  # BusMap, DynamicMap (SSR-safe Leaflet wrapper)
    └── package.json
````

## How it works

* Routes are built from small, reusable **segments** (e.g. Gate↔SUB, SUB↔Hall) that chain together into full trips — not hardcoded end-to-end paths
<<<<<<< HEAD
* Each simulated vehicle moves using real distance (Haversine, via `geolib`) and linear interpolation, not naive time-based guessing — so it correctly handles uneven stop spacing and mid-tick stop crossings
* Vehicles pause 20–60s at real stops, then resume automatically
* Multiple vehicles run simultaneously, each with its own route, direction, and lifecycle (vehicles can be added/removed dynamically)
* Position, route, and ETA are broadcast per-vehicle over Socket.io (`busUpdate-{id}`, `busRoute-{id}`, `busList`) — every connected client sees the same state, since the server is the single source of truth
* Buses and kekes share the same underlying route/trip engine — a keke is just a vehicle type with its own icon and (eventually) its own routes/speed profile
=======
* Each simulated bus moves using real distance (Haversine, via `geolib`) and linear interpolation, not naive time-based guessing — so it correctly handles uneven stop spacing and mid-tick stop crossings
* Buses pause 20–60s at real stops, then resume automatically
* Multiple buses run simultaneously, each with its own route, direction, and lifecycle (buses can be added/removed dynamically)
* Position, route, and ETA are broadcast per-bus over Socket.io (`busUpdate-{id}`, `busRoute-{id}`, `busList`) — every connected client sees the same state, since the server is the single source of truth
>>>>>>> 3e7ac06ded0317d5b3b90a88e111e7ba7fe69b13

## Roadmap

**Core engine (done)**

* [x] Real campus route coordinates, both directions
* [x] Simulation loop with correct stop detection
* [x] Live Socket.io broadcasting
<<<<<<< HEAD
* [x] Route + live vehicle marker(s) on Leaflet map
* [x] Multiple simultaneous vehicles, dynamic add/remove
=======
* [x] Route + live bus marker(s) on Leaflet map
* [x] Multiple simultaneous buses, dynamic add/remove
>>>>>>> 3e7ac06ded0317d5b3b90a88e111e7ba7fe69b13
* [x] Traveled/remaining polylines, end-of-route ETA

**Core UX (in progress)**

* [ ] Per-stop ETA + stop selector
<<<<<<< HEAD
* [ ] Bus/keke list/picker UI
* [ ] Filter by vehicle type and/or route
* [ ] Distinct marker icons for bus vs. keke
=======
* [ ] Bus list/picker UI
* [ ] Filter buses by route
>>>>>>> 3e7ac06ded0317d5b3b90a88e111e7ba7fe69b13

**Product/App shell (not started)**

* [ ] Design the app UI (Google Stitch or similar) — landing/home screen, navigation, how the map fits into a broader layout
* [ ] Code the designed UI and embed `BusMap` as one piece inside it
* [ ] Decide app information architecture — map-first vs. home screen first, where stop selection/filtering lives
* [ ] Branding pass — logo, color scheme, typography
* [ ] Responsive layout for the full app shell

**Data/content**

* [ ] More real routes (Market, other halls)
<<<<<<< HEAD
* [ ] Keke-specific routes (keke routes/stops may differ from bus routes on campus)
=======
>>>>>>> 3e7ac06ded0317d5b3b90a88e111e7ba7fe69b13

**Ops**

* [ ] Deployment (backend on Render/Railway/Fly.io, frontend on Vercel)
