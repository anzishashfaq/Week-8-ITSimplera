# RideFlow Backend

Express + MongoDB + Socket.io backend for the Week 8 real-time ride-hailing task.

## Run
1. Install Node.js LTS and MongoDB.
2. Copy `.env.example` to `.env` and set `MONGO_URI`, `JWT_SECRET`, and `CLIENT_URL`.
3. `npm install`
4. `npm run dev`

Health check: `GET http://localhost:5000/health`

## Core concurrency design
Ride creation creates a `requested` ride and calls `matchRide()`. MongoDB first ranks online drivers with a `2dsphere` `$near` query. For each candidate, the server executes:

`findOneAndUpdate({_id: driverId, status: 'online', currentRideId: null}, {$set:{status:'busy', currentRideId: rideId}})`

The conditional update is atomic. If two riders target the same driver, only one update can match the `status: online + currentRideId: null` condition; the losing request continues to the next candidate. The frontend never chooses the driver.

## Security
- bcrypt password hashing
- JWT access tokens + refresh-token endpoint
- JWT verified on every Socket.io handshake
- Helmet + CORS
- express-validator on auth input
- rate limiting for ride creation and GPS updates
- server-side role checks and ownership checks
- GPS anomaly rejection for implausible speed
- secrets only through `.env`

## Main APIs
See the root Postman collection. Required routes from the assignment are implemented under `/api`.

## Socket events
Client: `update-location`, `request-ride`, `join-trip`, `leave-trip`
Server: `ride-offer`, `ride-matched`, `no-drivers-available`, `driver-location-update`, `trip-started`, `trip-ended`, `surge-update`

## Surge job
`node-cron` runs every 3 minutes. For each GeoJSON zone it counts open requests and online drivers with `$geoWithin`, calculates a multiplier from demand/driver ratio, caps it at 3x, persists it, and broadcasts `surge-update`.

## Escrow simulation
`start-trip` creates/holds a transaction. Rider confirmation releases it. Dispute changes the transaction to `open` and keeps funds held for admin review. Cancellation before dispatch has no simulated fee; cancellation after acceptance/in-progress applies `CANCEL_FEE`.
