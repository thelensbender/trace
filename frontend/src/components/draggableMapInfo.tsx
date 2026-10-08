"use client";

import { useRef, useState } from "react";
import ContainerContent from "./draggableContent";

export default function DraggableContainer() {
  const [height, setHeight] = useState(300);
  const startY = useRef(0);
  const startHeight = useRef(300);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    startY.current = e.clientY;
    startHeight.current = height;

    const handlePointerMove = (e: PointerEvent) => {
      const delta = startY.current - e.clientY;

      setHeight(Math.min(600, Math.max(150, startHeight.current + delta)));
    };

    const handlePointerUp = () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);
    };

    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerup", handlePointerUp);
  };
  return (
    <div
      style={{ height }}
      className="absolute  -bottom-10 left-0 z-10 w-full rounded-t-3xl bg-white"
    >
      {/* Drag handle */}
      <div
        onPointerDown={handlePointerDown}
        className="flex h-10 cursor-ns-resize touch-none items-center justify-center"
      >
        <div className="h-1.5 w-12 rounded-full bg-gray-400" />
      </div>

      {/* Content */}
      <ContainerContent/>
    </div>
  );
}
