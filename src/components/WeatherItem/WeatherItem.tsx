import type { FC } from "react";
import CustomIcon from "../CustomIcon/CustomIcon";

interface WeatherItemProps {
  item: string;
  secondaryItem: string;
  secondaryValue?: string | number;
  icon: "Sun" | "Thermometer" | "Gauge" | "Wind" | "Cloud";
}

const WeatherItem: FC<WeatherItemProps> = ({
  icon,
  item,
  secondaryItem,
  secondaryValue,
}) => (
  <div className="rounded-xl bg-white p-4 text-center shadow-sm">
    <div className="mx-auto mb-2 w-8">
      <CustomIcon icon={icon} />
    </div>
    <p className="text-lg font-bold text-gray-800">{item}</p>
    {secondaryValue ? (
      <p className="text-sm text-gray-600">
        {secondaryItem}: {secondaryValue}
      </p>
    ) : (
      <p className="text-sm text-gray-600">{secondaryItem}</p>
    )}
  </div>
);
export default WeatherItem;
