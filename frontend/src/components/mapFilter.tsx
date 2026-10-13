import { ChevronDown } from "lucide-react";

export default function MapFilter() {
    const filter = ["All", "Bus", "Keke", "All routes"];
  return (
    <nav className="absolute top-3 md:left-110 left-3 flex gap-2 items-center z-1000">
      {filter.map((each) => {
        if (each === "All") {
          return (
            <div
              key={each}
              className="flex justify-center items-center bg-brand text-white text-xs xl:text-sm cursor-pointer px-4 py-1.5 rounded-full"
            >
              {each}
            </div>
          );
        }
        return (
          <div
            key={each}
            className="flex justify-center items-center bg-white gap-1 text-black text-xs xl:text-sm cursor-pointer px-4 py-1.5 rounded-full"
          >
            {each}
            {each === "All routes" && <ChevronDown size={14} />}
          </div>
        );
      })}
    </nav>
  );
}
