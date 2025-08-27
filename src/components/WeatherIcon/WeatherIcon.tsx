interface WeatherIconProps {
  icon: string;
  text: string;
}
const WeatherIcon: React.FC<WeatherIconProps> = ({ icon, text }) => (
  <div className="text-2xl">
    <img src={icon} alt={text} className="inline-block" />
    <span className="ml-2 text-gray-800">{text}</span>
  </div>
);
export default WeatherIcon;
