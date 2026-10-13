"use client";

import {
  useAllStops,
  useSelectedStop,
  useStopProgress,
} from "@/hooks/useStops";
import { useTraceStore, vehicleData } from "@/store/useTraceStore";
import { Bus, ChevronDown, Clock, Scooter, X } from "lucide-react";
import { useEffect, useState } from "react";
import StopListPicker from "./stoplistpicker";
import VehicleList from "./vehiclesList";

export default function ContainerContent() {
  const vehicles = useTraceStore((s) => s.vehicles);
  const vehiclesPopulation = Object.keys(vehicles).length;
  const selectedVehicle = useTraceStore((s) => s.selectedVehicle);
  const nearestStop = useTraceStore((s) => s.nearestStop);
  const selectedStop = useSelectedStop();
  const stopProgress = useStopProgress();
  const isConnected = useTraceStore((s) => s.isConnected);
  const [showStops, setShowStops] = useState(false);
  const allStops = useAllStops();

  // Counter for connection loss
function useStopwatch(isConnected: boolean) {
  const [connectionLossCount, setConnectionLossCount] = useState(0);

  useEffect(() => {
    setConnectionLossCount(0);

    if (isConnected) return;
    const interval = setInterval(() => {
      setConnectionLossCount((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [isConnected]);

  const minutes = Math.floor(connectionLossCount / 60);
  const remainingSeconds = connectionLossCount % 60;

  return `${minutes ?  (minutes > 1 ? `${minutes} minutes,` : `${minutes} minute,`) : ""} ${remainingSeconds > 1 ? `${remainingSeconds} seconds` : `${remainingSeconds} second`}`;
}

  const connectionLossCount = useStopwatch(isConnected)

  let selectedVehicleDetails: vehicleData | null =
    selectedVehicle !== null ? (vehicles[selectedVehicle] ?? null) : null;

  const eta = selectedVehicleDetails
    ? Math.ceil(selectedVehicleDetails.eta)
    : null;

  if (!isConnected) {
    return (
      <div className="text-muted text-sm md:text-base text-center">
        {`Last updated ${connectionLossCount} ago`}
      </div>
    );
  }
  if (selectedVehicle) {
    selectedVehicleDetails = vehicles?.[selectedVehicle];
  }
  if (!selectedVehicle) {
    return (
      //
      <div className="overflow-y-scroll px-3 md:px-5 pb-5 flex flex-col items-start gap-4 bg-white">
        <div>
          <div className="text-2xl lg:text-3xl font-bold">{`${Object.keys(vehicles).length} vehicles running`}</div>
          <div className="text-muted text-xs sm:text-sm md:text-base text-center md:text-start">
            Select a vehicle to see its arrival time
          </div>
        </div>
        <VehicleList
          vehiclesPopulation={vehiclesPopulation}
          vehicles={vehicles}
          selectedVehicle={selectedVehicle}
          allStops={allStops}
        />
      </div>
    );
  }
  return (
    <div className="px-3 pb-5 flex flex-col gap-4 bg-white">
      {/* Selected Vehicle Data */}
      <div className="bg-[#e9edfe] p-4 flex items-start justify-between rounded-lg">
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2">
            <div className="p-1.5 xl:p-2.5 rounded-full flex items-center bg-brand">
              {selectedVehicleDetails &&
              selectedVehicleDetails.type === "bus" ? (
                <Bus color="white" size={20} />
              ) : (
                <Scooter color="white" size={20} />
              )}
            </div>
            <p className="text-lg lg:text-2xl font-semibold">
              {selectedVehicle}
            </p>
          </div>
          <p className="text-xs lg:text-sm text-muted">{`${allStops && vehicles[selectedVehicle] && allStops[0]?.stopName ? (vehicles[selectedVehicle]?.stopName ? "Stopped at " + vehicles[selectedVehicle]?.stopName : "Heading towards " + allStops[0]?.stopName) : ""}`}</p>{" "}
          {/* Time of arrival */}
          <div className="flex items-center gap-1">
            <Clock size={17} color="#4A4F5C" />

            <p className="text-xs lg:text-sm text-muted">
              {selectedVehicleDetails?.finished
                ? "Trip ended"
                : `Trip ends in ${eta} ${eta === 1 ? "min" : "mins"}`}
            </p>
          </div>
        </div>

        <div className="flex flex-col items-end gap-2">
          <div
            onClick={() => useTraceStore.getState().setSelectedVehicle(null)}
            className="p-1 cursor-pointer w-fit rounded-full flex items-center bg-[#c7c9d6b4]"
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
              <p className="text-brand text-xs lg:text-sm">
                NEAREST STOP TO YOU
              </p>
            ) : (
              <p className="text-brand text-xs lg:text-sm">SELECTED STOP</p>
            )}
            <p className="text-lg lg:text-2xl font-semibold">
              {selectedStop?.stopName}
            </p>
          </div>
          <button
            onClick={() => setShowStops(true)}
            className="relative flex items-center gap-2 px-3 py-2 h-fit bg-[#e9edfe] rounded-lg"
          >
            <p className="text-muted text-xs lg:text-sm">Change Stop</p>
            <ChevronDown size={16} color="#4A4F5C" />
          </button>
          <StopListPicker
            open={showStops}
            onClose={() => setShowStops(false)}
          />
        </div>

        {/* Arrival window */}
        {stopProgress && stopProgress?.eta > 0 ? (
          <p className="text-brand text-xl lg:text-2xl font-bold">
            {`${stopProgress && Number((stopProgress.eta / 60).toFixed(1)) + (Number((stopProgress.eta / 60).toFixed(1)) > 1 ? " mins" : " min")}`}
            <span className="text-xs lg:text-sm text-muted font-normal">
              {" "}
              arrival window
            </span>
          </p>
        ) : (
          <p className="text-brand text-xl lg:text-2xl font-bold">
            {allStops.length === 0 ? "Trip ended" : "Already passed."}
          </p>
        )}
      </div>

      {/* Vehicles */}
      <VehicleList
        vehiclesPopulation={vehiclesPopulation}
        vehicles={vehicles}
        selectedVehicle={selectedVehicle}
        allStops={allStops}
      />
    </div>
  );
}
