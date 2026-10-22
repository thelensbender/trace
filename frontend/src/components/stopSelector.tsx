import { routePoint } from "@/store/useTraceStore";

type prop = {
  allStop: routePoint[];
  selectedStop: routePoint | null;
  onSelectStop: (stop: routePoint) => void;
};

export default function StopSelector({
  allStop,
  selectedStop,
  onSelectStop,
}: prop) {
  function handleChange(e: React.ChangeEvent<HTMLSelectElement>) {
    const selected = allStop.find((stop) => stop.stopName === e.target.value);
    if (selected) {
      onSelectStop(selected);
    }
  }

  return (
    <select className="animate-[fade-in-up_300ms_ease-out]" value={selectedStop?.stopName ?? ""} onChange={handleChange}>
      {allStop.map((stop, i) => (
        <option key={i} value={stop?.stopName ?? ""}>
          {stop?.stopName}
        </option>
      ))}
    </select>
  );
}
