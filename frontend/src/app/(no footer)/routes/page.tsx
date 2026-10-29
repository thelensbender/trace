"use client";

import { ChevronDown, ChevronUp, Info } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export default function Routes() {
  const [openRoute, setOpenRoute] = useState<number | null>(null);
  const routes = [
    {
      route: "Campus Gate to SUB",
      vehicles: ["Bus", "Keke"],
      stops: [
        "Campus Gate Bus Stop",
        "Local Government and Development Studies",
        "Central Technological and Laboratory Workshops (CTLW)",
        "Religious Ground",
        "Banking Area",
        "SUB Bus Stop 1",
        "SUB Bus Stop 2",
      ],
    },
    {
      route: "SUB to Halls",
      vehicles: ["Bus", "Keke"],
      stops: [
        "SUB Bus Stop 2",
        "Fajuyi Hall",
        "Moremi Hall",
        "Alumni Hall",
        "Awo Hall",
        "PG Hall",
        "Mozambique Hall",
        "Angola Hall",
      ],
    },
    {
      route: "SUB to Market",
      vehicles: ["Bus", "Keke"],
      stops: ["SUB Bus Stop 2", "Fajuyi Hall", "ETF Hall", "Market"],
    },
  ];

  const stopGroups = [
    {
      name: "SUB",
      stops: ["SUB Bus Stop 1", "SUB Bus Stop 2", "Opposite SUB"],
    },
    {
      name: "Halls",
      stops: [
        "Fajuyi Hall",
        "Moremi Hall",
        "Alumni Hall",
        "Awo Hall",
        "PG Hall",
        "Mozambique Hall",
        "Angola Hall",
      ],
    },
  ];
  return (
    <div className="flex flex-col gap-4 justify-start w-full md:w-4/5 lg:max-w-2/5 py-8 px-5 select-none overflow-scroll scrollbar-none">
      {/* Heading */}
      <div className="flex flex-col items-center gap-2">
        <p className="text-brand font-bold">Routes & Stops</p>
        <p className="text-center text-sm md:text-base text-muted">
          See which stops each route passes, in order
        </p>
      </div>

      {/* Routes */}
      <div className="flex flex-col gap-5">
        {routes.map((each, i) => {
          const stops = each.stops;
          return (
            <div
              key={i}
              onClick={() => setOpenRoute(openRoute === i ? null : i)}
              className="flex flex-col bg-card py-5 px-4 rounded-lg shadow-xs group transition-all duration-300 hover:bg-cardHover cursor-pointer"
            >
              <div className="flex items-start justify-between">
                <div className="flex flex-col gap-1 items-start justify-between">
                  <h1 className="text-lg font-bold">{each.route}</h1>
                  {/* Vehicle List */}
                  <div className="flex items-center gap-2">
                    {each.vehicles.map((each) => {
                      return (
                        <p
                          key={each}
                          className="bg-hardbg text-brand text-xs font-semibold rounded-full px-3 py-0.5"
                        >
                          {each}
                        </p>
                      );
                    })}
                  </div>
                  <p className="text-sm text-muted">{`${stops.length + (stops.length > 1 ? " stops" : "stop")}`}</p>
                </div>
                <span>
                  {openRoute === i ? (
                    <ChevronUp size={18} />
                  ) : (
                    <ChevronDown
                      size={18}
                      className="group-hover:animate-[chevron-bounce_5s_ease-in-out_infinite]"
                    />
                  )}
                </span>
              </div>

              {/* List of stops */}
              <div
                className={`grid transition-all duration-300 ease-out ${
                  openRoute === i
                    ? "grid-rows-[1fr] translate-y-0 scale-100 opacity-100"
                    : "invisible grid-rows-[0fr] -translate-y-2 scale-95 opacity-0 pointer-events-none"
                }`}
              >
                <div className="flex flex-col gap-4 overflow-hidden">
                  <ol className="px-4 py-2">
                    {stops.map((name, i) => {
                      const isEnd = i === 0 || i === stops.length - 1;
                      const isLast = i === stops.length - 1;
                      return (
                        <li
                          key={`${name}-${i}`}
                          className="relative flex items-center gap-3 pb-6 last:pb-0"
                        >
                          {/* line to the next stop */}
                          {!isLast && (
                            <span className="absolute left-2.25 top-5 h-full w-0.5 bg-slate-300" />
                          )}
                          <span
                            className={`relative z-10 shrink-0 rounded-full ${
                              isEnd
                                ? "h-5 w-5 border-2 border-indigo-600 bg-indigo-600"
                                : "ml-0.75 h-3.5 w-3.5 bg-[#4e46e5d7]"
                            }`}
                          />
                          <span
                            className={`text-sm ${
                              isEnd
                                ? "font-semibold text-foreground "
                                : "text-muted"
                            }`}
                          >
                            {name}
                          </span>
                        </li>
                      );
                    })}
                  </ol>
                  {/* See on live map */}
                  <Link
                    href="/map"
                    className="flex items-center justify-center w-full cursor-pointer bg-brand rounded-full px-7 py-2.5 lg:py-3 text-white font-semibold text-sm transition-all duration-150 hover:bg-brandHover hover:gap-3 active:scale-85"
                  >
                    See on live map
                  </Link>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Disclaimer */}
      <div className="p-4 bg-hardbg flex items-center gap-2 shadow-xs rounded-lg">
        <Info color="#4F46E5" size={20} />
        <p className="text-sm text-muted font-bold">
          Stops are shown in the order a vehicle reaches them.
        </p>
      </div>
    </div>
  );
}
