import { buildRoute, randomTrip, tripEnd } from "./routes.js";
import { segmentDistance, lerp } from "../shared/routeMath.js";

export function generateSpeed() {
  return Math.random() * (19 - 8) + 8;
}

export function createVehicle(id, type, segmentNames) {
  const route = buildRoute(segmentNames);
  const trip = createTrip(route, segmentNames, generateSpeed());
  return { id, type, route, trip, segments: segmentNames, i: 0 };
}

export function createTrip(route, segmentNames, speed = 8) {
  return {
    route,
    segments: segmentNames,
    speed,
    distanceTraveled: 0,
    status: "moving",
    stopUntil: null,
    currentPosition: route[0],
    finished: false,
  };
}

// Picks a random next trip starting where the last one ended
export function startNextTrip(vehicle) {
  const place = tripEnd(vehicle.segments);
  vehicle.segments = randomTrip(place);
  vehicle.route = buildRoute(vehicle.segments);
  vehicle.trip = createTrip(vehicle.route, vehicle.segments, generateSpeed());
}

export function tick(trip, secondsSinceLastTick) {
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

    if (
      pointDistance > distanceBeforeTick &&
      pointDistance <= newDistance &&
      route[i + 1].isStop
    ) {
      trip.distanceTraveled = pointDistance; // snap exactly to the stop
      trip.currentPosition = {
        lat: route[i + 1].lat,
        lng: route[i + 1].lng,
        stopName: route[i + 1]?.stopName,
      };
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
      const fraction =
        segLength === 0 ? 0 : Math.min(distanceIntoSegment / segLength, 1);
      trip.currentPosition = {
        ...lerp(route[i], route[i + 1], fraction),
        stopName: null,
      };
      return trip.currentPosition;
    }

    accumulated += segLength;
  }

  trip.finished = true;
  trip.currentPosition = route[route.length - 1];
  return trip.currentPosition;
}