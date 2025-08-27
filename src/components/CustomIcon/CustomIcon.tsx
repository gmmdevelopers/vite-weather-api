import { Cloud, Gauge, Sun, Thermometer, Wind } from "lucide-react";
import type { FC } from "react";

interface CustomIconProps {
  icon: "Sun" | "Thermometer" | "Gauge" | "Wind" | "Cloud";
}
const CustomIcon: FC<CustomIconProps> = ({ icon }) => {
  const className = "h-8 w-8 text-blue-600";
  switch (icon) {
    case "Sun":
      return <Sun className={className} />;
    case "Thermometer":
      return <Thermometer className={className} />;
    case "Gauge":
      return <Gauge className={className} />;
    case "Wind":
      return <Wind className={className} />;
    case "Cloud":
      return <Cloud className={className} />;
    default:
      return <Sun className={className} />;
  }
};
export default CustomIcon;
