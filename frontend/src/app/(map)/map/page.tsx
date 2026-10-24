import DraggableContainer from "@/components/draggableMapInfo";
import DynamicBusMap from "@/components/dynamicMap";

export default function Map() {
  return (
    <div className="relative h-full overflow-x-hidden scrollbar-thin [scrollbar-color:var(--border)_transparent]">
      <div className="h-full">
        <DynamicBusMap />
        <DraggableContainer />
      </div>
    </div>
  );
}
