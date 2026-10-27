import { useNextStops } from "@/hooks/useStops";
import { routePoint, useTraceStore, vehicleData } from "@/store/useTraceStore";
import { flyToWithOffset } from "../../utils/mapHelper";
import { Bus, Scooter } from "lucide-react";

type props = {
  vehiclesPopulation: number;
  vehicles: { [id: string]: vehicleData };
  selectedVehicle: string | null;
  allStops: routePoint[];
};

export default function VehicleList({
  vehiclesPopulation,
  vehicles,
  selectedVehicle,
  allStops,
}: props) {
  const nextStops = useNextStops();
  const mapV = useTraceStore((s) => s.map);
  return (
    <div className="flex w-full flex-col gap-3">
      {/* Headings */}
      <div className="flex items-center justify-between ">
        <h2 className="font-semibold lg:text-lg">Vehicles</h2>
        <p className="text-muted text-xs sm:text-sm lg:text-base">{`${vehiclesPopulation} active`}</p>
      </div>

      <div className="flex flex-col gap-3">
        {Object.keys(vehicles).map((vehicleID) => {
          const stopsForThisVehicle = nextStops[vehicleID];
          // Selected vehicle
          if (vehicleID === selectedVehicle) {
            return (
              <div
                key={vehicleID}
                className="bg-hardbg cursor-pointer p-3 flex items-center justify-between rounded-lg shadow-sm"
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
                  <div className="p-1.5 lg:p-3 h-fit w-fit rounded-full flex items-center bg-brand">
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
                      <p className="font-semibold h-fit w-fit lg:text-lg">
                        {vehicleID}
                      </p>
                      <p className="bg-brand text-xs text-white px-2 py-px flex items-center rounded-sm h-fit w-fit">
                        Selected
                      </p>
                    </div>
                    <p className="text-xs lg:text-sm text-muted">
                      {`${allStops && allStops[0]?.stopName ? (vehicles[vehicleID]?.stopName ? "Stopped at " + vehicles[selectedVehicle]?.stopName : "Heading towards " + allStops[0]?.stopName) : vehicles && vehicles[vehicleID]?.eta === 0 && allStops.length === 0 ? "Trip ended" : ""}`}
                    </p>
                  </div>
                </div>

                {/* Status */}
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
              className="p-3 flex cursor-pointer items-center justify-between rounded-lg shadow-sm hover:bg-hardbgHover"
              onClick={() => {
                useTraceStore.getState().setSelectedVehicle(vehicleID);
                useTraceStore.getState().setPanelHeight(350);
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
                <div className="p-1.5 lg:p-3 h-fit w-fit rounded-full flex items-center bg-[#e9edfe]">
                  {vehicles[vehicleID] && vehicles[vehicleID].type === "bus" ? (
                    <Bus color="black" size={20} />
                  ) : (
                    <Scooter color="black" size={20} />
                  )}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <p className="font-semibold lg:text-lg h-fit w-fit">
                      {vehicleID}
                    </p>
                  </div>
                  <p className="text-xs lg:text-sm text-muted">
                    {`${stopsForThisVehicle && stopsForThisVehicle[0]?.stopName ? (vehicles[vehicleID]?.stopName ? "Stopped at " + vehicles[vehicleID]?.stopName : "Heading towards " + stopsForThisVehicle[0]?.stopName) : vehicles && vehicles[vehicleID]?.eta === 0 && stopsForThisVehicle.length === 0 ? "Trip ended" : ""}`}
                  </p>
                </div>
              </div>

              {/* Status ping */}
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
  );
}
