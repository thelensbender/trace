const { buildRoute } = require("./routes.js");

const { getDistance } = require("geolib");

function generateSpeed() {
  return Math.random() * (19 - 8) + 8;
}

function segmentDistance(p1, p2) {
  return getDistance(
    { latitude: p1.lat, longitude: p1.lng },
    { latitude: p2.lat, longitude: p2.lng }
  );
}

function lerp(p1, p2, fraction) {
  return {
    lat: p1.lat + (p2.lat - p1.lat) * fraction,
    lng: p1.lng + (p2.lng - p1.lng) * fraction,
  };
}

function createVehicle(id, type, initialSegments) {
  const route = buildRoute(initialSegments);
  const trip = createTrip(route, generateSpeed()); // speed here for now
  return { id, type, route, trip, direction: "to", i: 0 };
}

function createTrip(route, speed = 8) {
  return {
    route,
    speed: speed,
    distanceTraveled: 0,
    status: "moving",
    stopUntil: null,
    currentPosition: route[0],
    finished: false,
  };
}

// Calculates the distance traveled and remaining and return their lat and lng points
function getRouteProgress(route, distanceTraveled, speed) {
  let  accumulated = 0;
  let totalDistance = 0
  for (let i = 0; i < route.length - 1; i++) {
    const segLength = segmentDistance(route[i], route[i + 1])
    totalDistance += segLength;
  }

  // Estimated time of Arrival
  const eta = (totalDistance - distanceTraveled)/speed;

  if(distanceTraveled >= totalDistance) {
    return {
      progress: {traveled: route,
      remaining:[]},
      eta: eta
    }
  }

  for (let i = 0; i < route.length - 1; i++) {
    const segLength = segmentDistance(route[i], route[i + 1])
    accumulated += segLength;
    const distanceIntoSegment = segLength - (accumulated - distanceTraveled);
    const fraction = segLength === 0 ? 0 : Math.min(distanceIntoSegment / segLength, 1);

    if(accumulated > distanceTraveled) {
      return {
        progress: {traveled: [...route.slice(0, i + 1), lerp(route[i], route[i + 1], fraction)],
        remaining:[lerp(route[i], route[i + 1], fraction), ...route.slice(i + 1, route.length)]},
        eta: eta
      }
    }
  }
}

function tick(trip, secondsSinceLastTick) {
  if (trip.finished) return trip.currentPosition;

  if (trip.status === "stopped") {
    if (Date.now() < trip.stopUntil) return trip.currentPosition;
    trip.status = "moving";
  }

  const distanceBeforeTick = trip.distanceTraveled;
  const newDistance = distanceBeforeTick + trip.speed * secondsSinceLastTick;

  const route = trip.route;
  let accumulated = 0;

  // Pass 1: did we cross any stop point between where we were and where we're going?
  for (let i = 0; i < route.length - 1; i++) {
    const segLength = segmentDistance(route[i], route[i + 1]);
    const pointDistance = accumulated + segLength;

    if (pointDistance > distanceBeforeTick && pointDistance <= newDistance && route[i + 1].isStop) {
      trip.distanceTraveled = pointDistance; // snap exactly to the stop
      trip.currentPosition = { lat: route[i + 1].lat, lng: route[i + 1].lng, stopName: route[i + 1]?.stopName };
      trip.status = "stopped";
      trip.stopUntil = Date.now() + (20 + Math.random() * 40) * 1000;
      return trip.currentPosition;
    }

    accumulated = pointDistance;
  }

  // Pass 2: no stop crossed — just find where we land now
  trip.distanceTraveled = newDistance;
  accumulated = 0;

  for (let i = 0; i < route.length - 1; i++) {
    const segLength = segmentDistance(route[i], route[i + 1]);

    if (accumulated + segLength >= trip.distanceTraveled) {
      const distanceIntoSegment = trip.distanceTraveled - accumulated;
      const fraction = segLength === 0 ? 0 : Math.min(distanceIntoSegment / segLength, 1);
      trip.currentPosition = { ...lerp(route[i], route[i + 1], fraction), stopName: null };
      return trip.currentPosition;
    }

    accumulated += segLength;
  }

  trip.finished = true;
  trip.currentPosition = route[route.length - 1];
  return trip.currentPosition;
}

module.exports = { createVehicle, createTrip, generateSpeed, tick, segmentDistance, lerp, getRouteProgress };