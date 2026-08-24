export function calculateFare(distanceKm,timeMin,surge=1){const base=100,perKm=45,perMin=8;return Math.round((base+distanceKm*perKm+timeMin*perMin)*surge)}
