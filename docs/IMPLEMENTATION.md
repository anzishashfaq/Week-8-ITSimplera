# Week 8 Implementation Notes

## 1. Architecture
React/Vite client → REST API + Socket.io → Express service → Mongoose → MongoDB.

## 2. Atomic matching
The server first performs a geospatial `$near` search over online drivers. It then locks each candidate using an atomic `findOneAndUpdate` whose predicate requires `status: online` and `currentRideId: null`. The update changes the driver to `busy` and stores the ride ID. Therefore two requests cannot successfully lock the same driver at the same instant. A failed lock causes the matcher to continue through the ranked candidates.

This directly addresses the assignment's requirement that every driver can be locked to exactly one request under simultaneous requests. The assignment says the server—not the frontend—must guarantee this. fileciteturn0file0L23-L27

## 3. Ride state machine
`requested → matched → accepted → in_progress → completed`

Cancellation can occur before completion. A rejected/expired-style dispatch is returned to `requested` and re-dispatched. The brief's target state machine includes requested, matched, accepted, in-progress, completed, rated/cancelled and disputed. fileciteturn0file0L10-L17

## 4. Real-time layer
Socket.io authenticates the JWT during handshake. Driver location is emitted to connected clients and trip rooms can be joined/left. Ride offers, match notifications, trip events and surge updates are emitted from the server.

## 5. Surge pricing
Every three minutes the cron job loops over configured GeoJSON zones, counts open requests and online drivers, calculates a demand/supply ratio and stores a multiplier capped at 3x. The job then broadcasts `surge-update`.

## 6. Trust and safety
- GPS anomaly check rejects physically impossible jumps.
- Ride endpoint is rate limited.
- Cancellation fee is simulated after a driver has accepted/started.
- Disputes keep escrow in `held` state.
- Rating ownership is checked against a completed shared ride.

These cover the trust/safety and advanced-feature requirements in the task. fileciteturn0file0L73-L89

## 7. API and database
All required API paths are implemented. The schema contains users, drivers, rides, zones, transactions and ratings corresponding to the assignment. fileciteturn0file0L102-L139
