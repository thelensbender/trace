"use client";

import { useRef, useState } from "react";
import ContainerContent from "./draggableContent";
import { useTraceStore } from "@/store/useTraceStore";

export default function DraggableContainer() {
  const isFullScreen = useTraceStore((s) => s.isFullScreen);
  // Vertical height
  const [height, setHeight] = useState(350);
  const startY = useRef(0);
  const startHeight = useRef(400);

  // Horizontal height change
  const [width, setWidth] = useState(400);
  const startX = useRef(0);
  const startWidth = useRef(320);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.preventDefault();
    startY.current = e.clientY;
    startHeight.current = height;

    const handlePointerMove = (e: PointerEvent) => {
      const delta = startY.current - e.clientY;

      setHeight(Math.min(600, Math.max(350, startHeight.current + delta)));
    };

    const handlePointerUp = () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);
      window.removeEventListener("pointercancel", handlePointerUp);
    };

    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerup", handlePointerUp);
    window.addEventListener("pointercancel", handlePointerUp);
  };

  const handleResizeDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.preventDefault();
    startX.current = e.clientX;
    startWidth.current = width;

    const move = (e: PointerEvent) => {
      const delta = e.clientX - startX.current;
      setWidth(Math.min(560, Math.max(390, startWidth.current + delta)));
    };
    const up = () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up); // added
    };

    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up); // added
  };
  return (
    <div
      style={
        {
          "--sheet-h": `${height}px`,
          "--sheet-w": `${width}px`,
        } as React.CSSProperties
      }
      className={`fixed -bottom-10 left-0 z-10 w-full h-(--sheet-h) md:h-full md:w-(--sheet-w) rounded-t-3xl md:rounded-none bg-white flex flex-col pt-10 md:pt-0 transition-[translate,opacity,visibility] duration-300 ease-out ${
        isFullScreen
          ? "pointer-events-none invisible translate-y-full opacity-0 md:-translate-x-full md:translate-y-0"
          : "translate-y-0 opacity-100 md:translate-x-0"
      }`}
    >
      {/* Drag handle (mobile) */}
      <div className="w-screen absolute inset-x-0 top-0 h-7 flex items-center justify-center md:hidden">
        <div
          onPointerDown={handlePointerDown}
          className="h-10 cursor-ns-resize touch-none flex items-center justify-center"
        >
          <div className="h-1.5 w-15 rounded-full bg-gray-400" />
        </div>
      </div>

      {/* Drag handle (desktop) */}
      <div
        onPointerDown={handleResizeDown}
        className="absolute top-4/9 right-0 hidden w-2 h-18 rounded-full bg-gray-400 cursor-ew-resize touch-none md:block"
      />

      <div className=" md:pt-15 flex-1 min-h-0 overflow-y-auto rounded-t-3xl md:rounded-none overscroll-contain touch-pan-y scrollbar-none pb-20">
        <ContainerContent />
      </div>
    </div>
  );
}
