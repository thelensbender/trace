"use client";

import { ChevronDown } from "lucide-react";
import { useTraceStore } from "@/store/useTraceStore";

export default function MapFilter() {
  const filter = ["All", "Bus", "Keke", "All routes"];
  const isFullScreen = useTraceStore((s) => s.isFullScreen)
  return (
    <nav className={`absolute top-3 left-3 ${isFullScreen ? "lg:left-10" : "md:left-110"} flex gap-2 items-center z-1000`}>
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
