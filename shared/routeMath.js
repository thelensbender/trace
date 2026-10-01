import { getDistance } from "geolib";

export function segmentDistance(p1, p2) {
  return getDistance(
    { latitude: p1.lat, longitude: p1.lng },
    { latitude: p2.lat, longitude: p2.lng },
  );
}

export function lerp(p1, p2, fraction) {
  return {
    lat: p1.lat + (p2.lat - p1.lat) * fraction,
    lng: p1.lng + (p2.lng - p1.lng) * fraction,
  };
}

// Calculates the distance traveled and remaining and return their lat and lng points
export function getRouteProgress(route, distanceTraveled, speed) {
  let accumulated = 0;
  let totalDistance = 0;
  for (let i = 0; i < route.length - 1; i++) {
    const segLength = segmentDistance(route[i], route[i + 1]);
    totalDistance += segLength;
  }

  // Estimated time of Arrival
  const eta = (totalDistance - distanceTraveled) / speed;

  if (distanceTraveled >= totalDistance) {
    return {
      progress: { traveled: route, remaining: [] },
      eta: eta,
    };
  }

  for (let i = 0; i < route.length - 1; i++) {
    const segLength = segmentDistance(route[i], route[i + 1]);
    accumulated += segLength;
    const distanceIntoSegment = segLength - (accumulated - distanceTraveled);
    const fraction =
      segLength === 0 ? 0 : Math.min(distanceIntoSegment / segLength, 1);

    if (accumulated > distanceTraveled) {
      return {
        progress: {
          traveled: [
            ...route.slice(0, i + 1),
            lerp(route[i], route[i + 1], fraction),
          ],
          remaining: [
            lerp(route[i], route[i + 1], fraction),
            ...route.slice(i + 1, route.length),
          ],
        },
        eta: eta,
      };
    }
  }
  return {
    progress: { traveled: route, remaining: [] },
    eta: eta,
  };
}

// ETA of vehicle from current position to selected stop
export function getDistanceToStop(
  route,
  selectedStop,
  distanceTraveled,
  speed,
) {
  const stopIndex = route.findIndex(
    (stopPoint) => stopPoint?.stopName === selectedStop?.stopName,
  );
  const truncatedRoute = route.slice(0, stopIndex + 1);

  const stopProgress = getRouteProgress(
    truncatedRoute,
    distanceTraveled,
    speed,
  );
  return stopProgress;
}

// Distance from each stop to user
export function findNearestStop(route, userLocation, distanceTraveled, speed) {
  const remaining = getRouteProgress(route, distanceTraveled, speed).progress
    .remaining;
  const stops = remaining.filter((point) => point?.isStop);
  let shortestDistance = Infinity;
  let shortestDistancePoint = null;
  if (stops.length === 0) {
    return null;
  }
  for (let i = 0; i < stops.length; i++) {
    const distanceFromEachStop = getDistance(
      { latitude: userLocation.lat, longitude: userLocation.lng },
      { latitude: stops[i].lat, longitude: stops[i].lng },
    );
    if (distanceFromEachStop <= shortestDistance) {
      shortestDistance = distanceFromEachStop;
      shortestDistancePoint = stops[i];
    }
  }
  return shortestDistancePoint;
}
