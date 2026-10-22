"use client";

import { X } from "lucide-react";
import { useTraceStore } from "@/store/useTraceStore";

type Item =
  | { kind: "marker"; label: string; src: string; big?: boolean }
  | { kind: "line"; label: string; color: string }
  | { kind: "dot"; label: string; color: string }
  | { kind: "user"; label: string }
  | { kind: "selected-stop"; label: string };

const MARKERS: Item[] = [
  { kind: "marker", label: "Bus", src: "/pointers/busPointer.png" },
  { kind: "marker", label: "Keke", src: "/pointers/kekePointer.png" }, // use your real file
  { kind: "marker", label: "Selected vehicle", src: "/pointers/busPointer.png", big: true },
  { kind: "dot", label: "Stop", color: "#E5121F" },
  { kind: "selected-stop", label: "Selected stop" },
  { kind: "user", label: "You are here" },
];

const LINES: Item[] = [
  { kind: "line", label: "Distance travelled", color: "#4F46E5" },
  { kind: "line", label: "Distance remaining", color: "#9CA3AF" },
];

function StopFlag() {
  return (
    <svg viewBox="0 0 32 44" className="h-8 w-6" aria-hidden="true">
      <rect x="6.75" y="5" width="2.5" height="35" rx="1.25" fill="#9B0A14" stroke="#fff" strokeWidth="1.2" paintOrder="stroke" />
      <circle cx="8" cy="40" r="3.5" fill="#E5121F" stroke="#fff" strokeWidth="2" />
      <path d="M9.25 5 H28 L22.5 11.5 L28 18 H9.25 Z" fill="#E5121F" stroke="#fff" strokeWidth="1.5" strokeLinejoin="round" />
      <circle cx="16" cy="11.5" r="2.6" fill="#fff" />
    </svg>
  );
}

function Row({ item }: { item: Item }) {
  return (
    <li className="flex items-center gap-3">
      <span className="flex h-8 w-8 shrink-0 items-center justify-center">
        {item.kind === "marker" && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={item.src} alt="" className={item.big ? "h-8 w-8" : "h-5 w-5"} />
        )}
        {item.kind === "line" && (
          <span className="block h-1 w-8 rounded-full" style={{ backgroundColor: item.color }} />
        )}
        {item.kind === "dot" && (
          <span className="block h-3 w-3 rounded-full" style={{ backgroundColor: item.color }} />
        )}
        {item.kind === "user" && <span className="user-dot user-dot-static block h-4 w-4" />}
        {item.kind === "selected-stop" && <StopFlag />}
      </span>
      <span className="text-xs text-muted sm:text-sm">{item.label}</span>
    </li>
  );
}

export default function Legend() {
  const open = useTraceStore((s) => s.legendOpen);
  const setOpen = useTraceStore((s) => s.setLegendOpen);

  return (
    <div
      id="map-legend"
      role="region"
      aria-label="Map legend"
      className={`absolute right-0 top-full z-1000 mt-2 w-56 rounded-2xl bg-white p-4 shadow-lg transition-[translate,opacity,visibility] duration-300 ease-out ${
        open
          ? "translate-x-0 opacity-100"
          : "pointer-events-none invisible translate-x-[120%] opacity-0"
      }`}
    >
      <div className="mb-3 flex items-center justify-between">
        <p className="text-sm font-semibold">Legend</p>
        <button
          onClick={() => setOpen(false)}
          aria-label="Close legend"
          className="rounded-full bg-[#c7c9d6b4] p-1"
        >
          <X size={14} color="#4A4F5C" />
        </button>
      </div>

      <ul className="flex flex-col gap-2">
        {MARKERS.map((item) => (
          <Row key={item.label} item={item} />
        ))}
      </ul>

      <div className="my-3 h-px bg-[#e5e7eb]" />

      <ul className="flex flex-col gap-2">
        {LINES.map((item) => (
          <Row key={item.label} item={item} />
        ))}
      </ul>
    </div>
  );
}