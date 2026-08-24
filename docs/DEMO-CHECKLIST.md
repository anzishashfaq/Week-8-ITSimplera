# 5-Minute Demo Checklist

- [ ] Start MongoDB.
- [ ] Start backend and show `/health`.
- [ ] Start frontend.
- [ ] Register a Driver and a Rider.
- [ ] Driver goes online and allows browser geolocation.
- [ ] Rider requests a ride and shows `finding/matched` state.
- [ ] Driver receives the Socket.io offer and accepts it.
- [ ] Open Live Trip on the rider side and show driver location updates.
- [ ] Driver starts the trip; show escrow transaction as held.
- [ ] Rider confirms drop-off; show transaction released.
- [ ] Run `npm run concurrency` and show PASS/no duplicate driver assignment.
- [ ] Explain the atomic `findOneAndUpdate` condition and why frontend cannot cause a double assignment.
