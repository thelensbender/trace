
import DraggableContainer from "@/components/draggableMapInfo";
import DynamicBusMap from "@/components/dynamicMap"
import { ChevronDown } from "lucide-react";

export default function Map() {
  const filter = ["All", "Bus", "Keke", "All routes"]
  return (
    <div className="relative h-screen overflow-hidden">
      <nav className="absolute top-3 left-3 flex items-center">
        {filter.map((each) => {
          if (each === "All") {
            return (
              <div
                key={each}
                className="flex justify-center items-center bg-brand text-white text-xs xl:text-sm font-semibold cursor-pointer px-4 py-1.5 rounded-full"
              >
                {each}
              </div>
            );
          }
          return (
            <div
            key={each}
              className="flex justify-center items-center gap-1 text-muted text-xs xl:text-sm font-semibold cursor-pointer px-4 py-1.5 rounded-full"
            >
              {each}
              {each === "All routes" && <ChevronDown size={14}/>}
            </div>
          );
        })}
      </nav>
      <DynamicBusMap/>
      <DraggableContainer/>
    </div>
  )
}