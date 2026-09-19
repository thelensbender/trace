import { useMapEvent } from "react-leaflet";

type MapClickHandlerProps = {
  setSelectedVehicle: React.Dispatch<React.SetStateAction<string | null>>;
};

export default function MapClickHandler({ setSelectedVehicle }: MapClickHandlerProps): null {
  useMapEvent('click', () => setSelectedVehicle(null));
  return null;
}