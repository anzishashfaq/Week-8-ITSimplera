# RideFlow — Full-Stack Real-Time Ride-Hailing & Dispatch Platform

Completed Week 8 implementation based on the supplied task brief. The brief requires a React frontend, secure REST + WebSocket backend, MongoDB geospatial matching, atomic two-sided driver assignment, surge pricing, escrow simulation, cancellation/dispute flow, ratings, security controls, documentation, Postman collection and a concurrency demonstration. fileciteturn0file0L19-L28

## Included
- `backend/` — Node.js, Express, MongoDB/Mongoose, JWT, bcrypt, Socket.io, cron
- `frontend/` — React/Vite, React Router, Axios, Socket.io client, Leaflet
- `tests/concurrency-test.js` — 20 simultaneous riders vs 3 nearby drivers
- `postman/RideFlow.postman_collection.json`
- `docs/ER-Diagram.svg`
- `docs/IMPLEMENTATION.md`

## Required task coverage
The assignment specifically requires atomic driver assignment, real-time location, surge recalculation, escrow/dispute behavior, and security controls. fileciteturn0file0L37-L54 fileciteturn0file0L90-L101

## Start backend
```bash
cd backend
cp .env.example .env
npm install
npm run dev
```

## Start frontend
```bash
cd frontend
npm install
npm run dev
```

Open the Vite URL shown in the terminal, normally `http://localhost:5173`.

## MongoDB
Use local MongoDB or MongoDB Atlas. The driver and zone collections use `2dsphere` indexes, as required by the task. fileciteturn0file0L128-L139

## Demo flow
1. Register one Driver and one Rider in separate browser windows.
2. Driver goes online and sends location.
3. Rider requests a ride.
4. Driver receives a Socket.io `ride-offer` and accepts.
5. Rider can open Live Trip; driver-location updates are delivered over WebSocket.
6. Driver starts the trip; escrow becomes held.
7. Rider confirms drop-off; transaction becomes released.
8. After completion, either party can submit one 1–5 rating for the other.

The frontend includes the requested rider/driver views and protected role-specific routing. fileciteturn0file0L55-L72

## Concurrency proof
With MongoDB running and the backend started:
```bash
cd backend
npm run concurrency
```
The test creates 3 online drivers and 20 riders, sends the 20 ride requests concurrently, and checks that no driver is assigned to more than one ride in the burst.

The assignment explicitly calls for a concurrency test demonstrating consistent non-duplicate assignments. fileciteturn0file0L87-L89

## Important note
This is a working internship/demo implementation rather than a payment-processing production system. Escrow is intentionally simulated, and the ETA uses a distance/speed estimate instead of a commercial routing API. Those choices match the brief's simulation/estimate language. fileciteturn0file0L46-L50 fileciteturn0file0L79-L79
