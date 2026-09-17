import { useMapEvent } from "react-leaflet";

type MapClickHandlerProps = {
  setSelectedBus: React.Dispatch<React.SetStateAction<string | null>>;
};

export default function MapClickHandler({ setSelectedBus }: MapClickHandlerProps): null {
  useMapEvent('click', () => setSelectedBus(null));
  return null;
}