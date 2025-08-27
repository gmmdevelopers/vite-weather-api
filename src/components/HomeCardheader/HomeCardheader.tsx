import type { FC } from "react";
import { CardDescription, CardHeader, CardTitle } from "../ui/card";

interface HomeCardheaderProps {
  title: string;
  description: string;
}

const HomeCardheader: FC<HomeCardheaderProps> = ({ title, description }) => (
  <CardHeader className="pb-4 text-center">
    <CardTitle className="text-2xl font-bold text-gray-800 md:text-3xl">
      {title}
    </CardTitle>
    <CardDescription className="mx-auto max-w-2xl text-base text-gray-600 md:text-lg">
      {description}
    </CardDescription>
  </CardHeader>
);
export default HomeCardheader;
