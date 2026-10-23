"use client";

import {
  useAllStops,
  useSelectedStop,
  useStopProgress,
} from "@/hooks/useStops";
import { useTraceStore, vehicleData } from "@/store/useTraceStore";
import { Bus, ChevronDown, Clock, Scooter, SearchX, X } from "lucide-react";
import { useEffect, useState } from "react";
import StopListPicker from "./stoplistpicker";
import VehicleList from "./vehiclesList";
import SkeletonLoader from "./skeletonLoader";
import { useFilteredVehicles } from "@/hooks/useFilteredVehicles";

// Counter for connection loss
const plural = (n: number, word: string) => `${n} ${word}${n > 1 ? "s" : ""}`;

function useStopwatch(isConnected: boolean) {
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    if (isConnected) return;

    const start = Date.now();
    const interval = setInterval(() => {
      setElapsed(Math.floor((Date.now() - start) / 1000));
    }, 1000);

    return () => {
      clearInterval(interval);
      setElapsed(0); // reset on reconnect; allowed in cleanup
    };
  }, [isConnected]);

  const minutes = Math.floor(elapsed / 60);
  const seconds = elapsed % 60;

  return minutes
    ? `${plural(minutes, "minute")}, ${plural(seconds, "second")}`
    : plural(seconds, "second");
}
export default function ContainerContent() {
  const vehicles = useTraceStore((s) => s.vehicles);
  const filtered = useFilteredVehicles();
  const typeFilter = useTraceStore((s) => s.typeFilter);
  const vehiclesPopulation = Object.keys(filtered).length;
  const selectedVehicle = useTraceStore((s) => s.selectedVehicle);
  const nearestStop = useTraceStore((s) => s.nearestStop);
  const selectedStop = useSelectedStop();
  const stopProgress = useStopProgress();
  const isConnected = useTraceStore((s) => s.connectionStatus === "connected");
  const tilesLoaded = useTraceStore((s) => s.tilesLoaded);
  const allStops = useAllStops();
  const [showStops, setShowStops] = useState(false);
  const [timedOut, setTimedOut] = useState(false);

  const routeChips = [
    { label: "Gate to Hall", value: "gateToHall" },
    { label: "Hall to Gate", value: "hallToGate" },
  ] as const;

  // Clears finding vehicle UI after 5 seconds
  useEffect(() => {
    if (!isConnected || tilesLoaded) return;

    const timer = setTimeout(() => setTimedOut(true), 20000);
    return () => clearTimeout(timer);
  }, [isConnected, tilesLoaded]);
  const findVehicle = isConnected && !tilesLoaded && !timedOut;

  const connectionLossCount = useStopwatch(isConnected);

  let selectedVehicleDetails: vehicleData | null =
    selectedVehicle !== null ? (vehicles[selectedVehicle] ?? null) : null;

  const eta = selectedVehicleDetails
    ? Math.ceil(selectedVehicleDetails.eta)
    : null;

  // If not connected to the server
  if (!isConnected) {
    return (
      <div
        key={String(!isConnected)}
        className="flex flex-col text-muted text-sm md:text-base text-center animate-[fade-in-up_300ms_ease-out]"
      >
        {`Last updated ${connectionLossCount} ago`}
      </div>
    );
  }
  // If connected to the server
  if (isConnected) {
    if (Object.entries(vehicles).length < 1) {
      // Finding vehicle and skeleton displays for just 5 seconds
      if (findVehicle) {
        return (
          <div
            key={String(findVehicle)}
            className="flex flex-col justify-center items-center w-full gap-4 px-3 md:px-5 animate-[fade-in-up_300ms_ease-out]"
          >
            <div className="flex items-center gap-2">
              <span
                aria-hidden="true"
                className="h-4 w-4 shrink-0 animate-spin rounded-full border-[3px] border-[#e9edfe] border-t-brand"
              />
              <p className="text-brand text-sm">Finding Vehicles...</p>
            </div>

            <SkeletonLoader />
          </div>
        );
      }
      // Show that there is no Vehicle
      if (tilesLoaded) {
        return (
          <div
            key={String(tilesLoaded)}
            className="flex flex-col gap-4 items-center justify-center px-3 md:px-5 animate-[fade-in-up_300ms_ease-out]"
          >
            <div className="bg-[#e9edfe] p-4 rounded-full">
              <Clock color="#4F46E5" size={30} />
            </div>
            <h2 className="font-semibold lg:text-lg">
              No vehicles running right now
            </h2>
            <p className="text-muted text-xs sm:text-sm lg:text-base text-center">
              Transport is not running at the moment. Check back a little later.
            </p>
          </div>
        );
      }
    }
    if (selectedVehicle) {
      selectedVehicleDetails = vehicles?.[selectedVehicle];
    }
    // If there are vehicles
    if (Object.entries(vehicles).length >= 1) {
      // If vehicle details are still loading up
      if (!vehicles[Object.keys(vehicles)[0]].status || !tilesLoaded) {
        return (
          <div
            key={String(
              !vehicles[Object.keys(vehicles)[0]].status || !tilesLoaded,
            )}
            className="flex flex-col justify-center items-center w-full gap-4 px-3 md:px-5 animate-[fade-in-up_300ms_ease-out]"
          >
            <div className="flex items-center gap-2">
              <span
                aria-hidden="true"
                className="h-4 w-4 shrink-0 animate-spin rounded-full border-[3px] border-[#e9edfe] border-t-brand"
              />
              <p className="text-brand text-sm">Finding Vehicles...</p>
            </div>

            <SkeletonLoader />
          </div>
        );
      }
      // If no vehicle is selected
      if (!selectedVehicle) {
        const count = Object.keys(filtered).length;
        const nouns = {
          all: { one: "vehicle", many: "vehicles" },
          bus: { one: "bus", many: "buses" },
          keke: { one: "keke", many: "keke" },
        } as const;

        const label =
          count === 1 ? nouns[typeFilter].one : nouns[typeFilter].many;

        if (typeFilter !== "all" && count < 1) {
          return (
            <div
              key={String(count < 1)}
              className="flex flex-col gap-4 items-center justify-center px-3 md:px-5 animate-[fade-in-up_300ms_ease-out]"
            >
              <div className="bg-[#e9edfe] p-4 rounded-full">
                <SearchX color="#4F46E5" size={30} />
              </div>
              <h2 className="font-semibold lg:text-lg">
                {`No ${typeFilter} on selected route right now`}
              </h2>
              <p className="text-muted text-xs sm:text-sm lg:text-base text-center">
                Transport is not running at the moment. Check back a little
                later.
              </p>
              <button
                type="reset"
                onClick={() => useTraceStore.getState().resetFilters()}
                className={`flex items-center justify-center w-full cursor-pointer bg-brand rounded-full px-7 md:px-8 py-3 md:py-3.5 gap-2 text-white font-semibold text-xs sm:text-sm md:text-base transition-all duration-150 hover:bg-[#7871f1] active:scale-85`}
              >
                Clear filters
              </button>
            </div>
          );
        }
        return (
          <div
            key={String(!selectedVehicle)}
            className="overflow-y-scroll px-3 md:px-5 pb-5 flex flex-col items-start gap-4 bg-white animate-[fade-in-up_300ms_ease-out]"
          >
            <div>
              <div className="text-2xl lg:text-3xl font-bold">{`${count} ${label} running`}</div>{" "}
              <div className="text-muted text-xs sm:text-sm md:text-base text-center md:text-start">
                Select a vehicle to see its arrival time
              </div>
            </div>
            <VehicleList
              vehiclesPopulation={vehiclesPopulation}
              vehicles={filtered}
              selectedVehicle={selectedVehicle}
              allStops={allStops}
            />
          </div>
        );
      }
      // If there is a selected Vehicle
      return (
        <div
          key={String(selectedVehicle)}
          className="px-3 pb-5 flex flex-col gap-4 bg-white animate-[fade-in-up_300ms_ease-out]"
        >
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
                onClick={() =>
                  useTraceStore.getState().setSelectedVehicle(null)
                }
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
                <p className="capitalize">
                  {vehicles[selectedVehicle]?.status}
                </p>
              </div>
            </div>
          </div>

          {/* Stops */}
          <div className="p-4 shadow-sm flex flex-col gap-2 rounded-lg">
            <div className="relative flex justify-between">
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
            vehicles={filtered}
            selectedVehicle={selectedVehicle}
            allStops={allStops}
          />
        </div>
      );
    }
    return <SkeletonLoader />;
  }
}
