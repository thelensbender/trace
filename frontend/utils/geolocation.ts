import { findNearestStop } from "../../shared/routeMath";
import { routePoint } from "@/components/vehicleMap";

export function getUserLocation(): Promise<routePoint | null> {
  if ("geolocation" in navigator) {
    return new Promise((resolve, reject) => {
      // 1. Get the current position
      navigator.geolocation.getCurrentPosition(
        (position) => {
          // Success callback
          const latitude = position.coords.latitude;
          const longitude = position.coords.longitude;

          resolve({ lat: latitude, lng: longitude });
        },
        (error) => {
          // Error callback
          switch (error.code) {
            case error.PERMISSION_DENIED:
              reject(new Error("User denied the request for Geolocation."));
              break;
            case error.POSITION_UNAVAILABLE:
              reject(new Error("Location information is unavailable."));
              break;
            case error.TIMEOUT:
              reject(new Error("The request to get user location timed out."));
              break;
            default:
              reject(new Error("An unknown error occurred."));
              break;
          }
        },
        {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 0,
        },
      );
    });
  } else {
    return Promise.reject(
      new Error("Geolocation is not supported by this browser."),
    );
  }
}

export async function fetchNearestStop(
  route: { lat: number; lng: number; isStop: boolean; stopName: string }[],
  distanceTraveled: number,
  speed: number,
  userLocation: { lat: number; lng: number } | null,
) {
  if (!userLocation) {
    return;
  }
  try {
    const userLocationVar = userLocation;
    const stop = findNearestStop(
      route,
      userLocationVar,
      distanceTraveled,
      speed,
    );
    return stop;
  } catch (error) {
    console.error(error);
    return;
  }
}
