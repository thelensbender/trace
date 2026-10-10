"use client";

import {
  useAllStops,
  useNextStops,
  useSelectedStop,
  useStopProgress,
} from "@/hooks/useStops";
import { useTraceStore, vehicleData } from "@/store/useTraceStore";
import { Bus, ChevronDown, Clock, Scooter, X } from "lucide-react";
import { flyToWithOffset } from "../../utils/mapHelper";
import { useState } from "react";
import StopListPicker from "./stoplistpicker";

export default function ContainerContent() {
  const mapV = useTraceStore((s) => s.map);
  const vehicles = useTraceStore((s) => s.vehicles);
  const vehiclesPopulation = Object.keys(vehicles).length;
  const selectedVehicle = useTraceStore((s) => s.selectedVehicle);
  const nearestStop = useTraceStore((s) => s.nearestStop);
  const selectedStop = useSelectedStop();
  const stopProgress = useStopProgress();
  const [showStops, setShowStops] = useState(false);
  const allStops = useAllStops();
  const nextStops = useNextStops();
  let selectedVehicleDetails: vehicleData | null =
    selectedVehicle !== null ? (vehicles[selectedVehicle] ?? null) : null;

  const eta = selectedVehicleDetails
    ? Math.ceil(selectedVehicleDetails.eta)
    : null;

  if (selectedVehicle) {
    selectedVehicleDetails = vehicles?.[selectedVehicle];
  }
  if (!selectedVehicle) {
    return (
      <div className="px-3 text-muted text-xs sm:text-sm md:text-base text-center">{`${vehiclesPopulation}  ${vehiclesPopulation > 1 ? "vehicles" : "vehicle"} running. Tap one to see its arrival time`}</div>
    );
  }
  return (
    <div className="px-3 pb-5 flex flex-col gap-4 bg-white">
      {/* Selected Vehicle Data */}
      <div className="bg-[#e9edfe] p-4 flex items-start justify-between rounded-lg">
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-full flex items-center bg-brand">
              {selectedVehicleDetails &&
              selectedVehicleDetails.type === "bus" ? (
                <Bus color="white" size={20} />
              ) : (
                <Scooter color="white" size={20} />
              )}
            </div>
            <p className="text-lg font-semibold">{selectedVehicle}</p>
          </div>
          <p className="text-xs text-muted">{`${allStops && allStops[0]?.stopName ? "Close to " + allStops[0]?.stopName : ""}`}</p>
          {/* Time of arrival */}
          <div className="flex items-center gap-1">
            <Clock size={17} color="#4A4F5C" />

            <p className="text-xs text-muted">
              {selectedVehicleDetails?.finished
                ? "Trip ended"
                : `Trip ends in ${eta} ${eta === 1 ? "min" : "mins"}`}
            </p>
          </div>
        </div>

        <div className="flex flex-col items-end gap-2">
          <div
            onClick={() => useTraceStore.getState().setSelectedVehicle(null)}
            className="p-1 w-fit rounded-full flex items-center bg-[#c7c9d6b4]"
          >
            <X color="#4A4F5C" size={18} />
          </div>
          <div
            className={`flex items-center gap-2 px-2 py-0.75 rounded-full text-xs  ${vehicles[selectedVehicle]?.status === "moving" ? "text-live bg-[#83F7A9]" : "text-muted bg-[#d3d5df]"}`}
          >
            <div
              className={`w-fit p-0.75 rounded-full ${vehicles[selectedVehicle]?.status === "moving" ? "bg-live animate-ping" : "bg-[#989aa1]"}`}
            ></div>
            <p className="capitalize">{vehicles[selectedVehicle]?.status}</p>
          </div>
        </div>
      </div>

      {/* Stops */}
      <div className="p-4 shadow-sm flex flex-col gap-2 rounded-lg">
        <div className="flex justify-between">
          <div>
            {nearestStop?.stopName === selectedStop?.stopName ? (
              <p className="text-brand text-xs">NEAREST STOP TO YOU</p>
            ) : (
              <p className="text-brand text-xs">SELECTED STOP</p>
            )}
            <p className="text-lg font-semibold">{selectedStop?.stopName}</p>
          </div>
          <button
            onClick={() => setShowStops(true)}
            className="relative flex items-center gap-2 px-3 py-2 h-fit bg-[#e9edfe] rounded-lg"
          >
            <p className="text-muted text-xs">Change Stop</p>
            <ChevronDown size={16} color="#4A4F5C" />
          </button>
          <StopListPicker
            open={showStops}
            onClose={() => setShowStops(false)}
          />
        </div>

        {/* Arrival window */}
        {stopProgress && stopProgress?.eta > 0 ? (
          <p className="text-brand text-xl font-bold">
            {`${stopProgress && Number((stopProgress.eta / 60).toFixed(1)) + (Number((stopProgress.eta / 60).toFixed(1)) > 1 ? " mins" : " min")}`}
            <span className="text-xs text-muted font-normal">
              {" "}
              arrival window
            </span>
          </p>
        ) : (
          <p className="text-brand text-xl font-bold">
            {allStops.length === 0 ? "Trip ended" : "Already passed."}
          </p>
        )}
      </div>

      {/* Vehicles */}
      <div className="flex flex-col gap-3">
        {/* Headings */}
        <div className="flex items-center justify-between">
          <h2 className="font-semibold">Vehicles</h2>
          <p className="text-muted text-xs sm:text-sm md:text-base">{`${vehiclesPopulation}  ${vehiclesPopulation > 1 ? "active vehicles" : "active vehicle"}`}</p>
        </div>

        <div className="flex flex-col gap-3">
          {Object.keys(vehicles).map((vehicleID) => {
            const stopsForThisVehicle = nextStops[vehicleID];
            if (vehicleID === selectedVehicle) {
              return (
                <div
                  key={vehicleID}
                  className="bg-[#e9edfe] p-3 flex items-center justify-between rounded-lg shadow-sm"
                  onClick={() => {
                    const vehiclePosition = {
                      lat: vehicles[vehicleID].lat,
                      lng: vehicles[vehicleID].lng,
                    };
                    if (mapV && vehiclePosition) {
                      flyToWithOffset(mapV, vehiclePosition, 17, 200);
                    }
                  }}
                >
                  <div className="flex items-center gap-3">
                    {/* Vehicle Icon */}
                    <div className="p-1.5 h-fit w-fit rounded-full flex items-center bg-brand">
                      {vehicles[vehicleID] &&
                      vehicles[vehicleID].type === "bus" ? (
                        <Bus color="white" size={20} />
                      ) : (
                        <Scooter color="white" size={20} />
                      )}
                    </div>
                    <div>
                      {/* Selected indicator */}
                      <div className="flex items-center gap-2">
                        <p className="font-semibold h-fit w-fit">{vehicleID}</p>
                        <p className="bg-brand text-xs text-white px-2 py-px flex items-center rounded-sm h-fit w-fit">
                          Selected
                        </p>
                      </div>
                      <p className="text-xs text-muted">
                        {`${allStops && allStops[0]?.stopName ? "Close to " + allStops[0]?.stopName : (vehicles && vehicles[vehicleID]?.eta === 0 && allStops.length === 0 ? "Trip ended" : "")}`}
                      </p>
                    </div>
                  </div>

                  <div
                    className={`flex items-center gap-2 px-2 py-0.75 rounded-full text-xs  ${vehicles[vehicleID]?.status === "moving" ? "text-live bg-[#83F7A9]" : "text-muted bg-[#d3d5df]"}`}
                  >
                    <div
                      className={`w-fit p-0.75 rounded-full ${vehicles[vehicleID]?.status === "moving" ? "bg-live animate-ping" : "bg-[#989aa1]"}`}
                    ></div>
                    <p className="capitalize">{vehicles[vehicleID]?.status}</p>
                  </div>
                </div>
              );
            }

            // Non selected vehicle
            return (
              <div
                key={vehicleID}
                className="p-3 flex items-center justify-between rounded-lg shadow-sm"
                onClick={() => {
                  useTraceStore.getState().setSelectedVehicle(vehicleID);
                  const vehiclePosition = {
                    lat: vehicles[vehicleID].lat,
                    lng: vehicles[vehicleID].lng,
                  };
                  if (mapV && vehiclePosition) {
                    flyToWithOffset(mapV, vehiclePosition, 17, 100);
                  }
                }}
              >
                <div className="flex items-center gap-3">
                  {/* Vehicle Icon */}
                  <div className="p-1.5 h-fit w-fit rounded-full flex items-center bg-[#e9edfe]">
                    {vehicles[vehicleID] &&
                    vehicles[vehicleID].type === "bus" ? (
                      <Bus color="black" size={20} />
                    ) : (
                      <Scooter color="black" size={20} />
                    )}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="font-semibold h-fit w-fit">{vehicleID}</p>
                    </div>
                    <p className="text-xs text-muted">{`${stopsForThisVehicle && stopsForThisVehicle[0]?.stopName ? "Close to " + stopsForThisVehicle[0]?.stopName : (vehicles && vehicles[vehicleID]?.eta === 0 && stopsForThisVehicle.length === 0 ? "Trip ended" : "")}`}</p>
                  </div>
                </div>

                <div
                  className={`flex items-center gap-2 px-2 py-0.75 rounded-full text-xs  ${vehicles[vehicleID]?.status === "moving" ? "text-live bg-[#83F7A9]" : "text-muted bg-[#e9edfe]"}`}
                >
                  <div
                    className={`w-fit p-0.75 rounded-full ${vehicles[vehicleID]?.status === "moving" ? "bg-live animate-ping" : "bg-[#bbbdc4]"}`}
                  ></div>
                  <p className="capitalize">{vehicles[vehicleID]?.status}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
