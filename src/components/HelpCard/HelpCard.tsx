import type { FC } from "react";
import CustomIcon from "../CustomIcon/CustomIcon";
import { Card, CardContent } from "../ui/card";

interface HelpCardProps {
  title: string;
  description: string;
  icon: "Sun" | "Thermometer" | "Gauge" | "Wind" | "Cloud";
}

const HelpCard: FC<HelpCardProps> = ({ description, icon, title }) => (
  <Card className="card-hover overflow-hidden rounded-2xl border-0 text-center shadow-md">
    <CardContent className="p-6">
      <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-blue-100">
        <CustomIcon icon={icon} />
      </div>
      <h4 className="mb-2 text-lg font-semibold">{title}</h4>
      <p className="text-sm text-gray-600">{description}</p>
    </CardContent>
  </Card>
);
export default HelpCard;
