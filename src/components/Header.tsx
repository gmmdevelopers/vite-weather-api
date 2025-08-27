import type { FC } from "react";

interface HeaderProps {
  text: string;
}

const Header: FC<HeaderProps> = ({ text }) => (
  <header className="mb-8 flex items-center justify-between">
    <h1 className="text-2xl font-bold text-white md:text-3xl">{text}</h1>
  </header>
);
export default Header;
