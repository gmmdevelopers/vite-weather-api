import { MapPin } from "lucide-react";
import type { FC } from "react";

interface WeatherRegionProps {
  region: string;
  location: string;
}
const WeatherRegion: FC<WeatherRegionProps> = ({ region }) => (
  <div>
    <div className="mb-2 flex items-center gap-2">
      <MapPin className="h-5 w-5 text-blue-600" />
      <h2 className="text-xl font-bold text-gray-800">{region}</h2>
    </div>
    <p className="text-gray-600">{region}</p>
  </div>
);
export default WeatherRegion;
