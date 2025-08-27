import useWeather from "../hooks/useWeather/useWeather";
import { Card, CardContent } from "@/components/ui/card";
import Header from "@/components/Header/Header";
import SearchForm from "@/components/SearchForm/SearchForm";
import HelpCard from "@/components/HelpCard/HelpCard";
import ErrorModal from "@/components/ErrorModal/ErrorModal";
import WeatherItem from "@/components/WeatherItem/WeatherItem";
import HomeCardheader from "@/components/HomeCardheader/HomeCardheader";
import WeatherRegion from "@/components/WeatherRegion/WeatherRegion";
import WeatherIcon from "@/components/WeatherIcon/WeatherIcon";

const HomeScreen = () => {
  const { error, loading, searchByCity, weatherData, cleanError } =
    useWeather();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>, city: string) => {
    e.preventDefault();
    if (city.trim()) {
      searchByCity(city);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-400 to-blue-600 p-4 md:p-8">
      <ErrorModal
        isOpen={!!error}
        onClose={cleanError}
        title="Error"
        details={error || ""}
        message={""}
      />
      <div className="mx-auto max-w-4xl">
        <Header text="Clima app" />
        <Card className="overflow-hidden rounded-2xl border-0 bg-white/95 shadow-xl backdrop-blur-lg">
          <HomeCardheader
            title="Consulta el Clima"
            description="Obtén información meteorológica actualizada de cualquier ciudad del mundo"
          />
          <CardContent className="space-y-6">
            <SearchForm handleSubmit={handleSubmit} loading={loading} />

            {weatherData ? (
              <div className="mt-8 space-y-6">
                <Card className="overflow-hidden rounded-2xl border-0 bg-gradient-to-r from-blue-50 to-cyan-50 shadow-md">
                  <CardContent className="p-6">
                    <div className="flex flex-col items-center justify-between md:flex-row">
                      <WeatherRegion
                        region={`${weatherData.location.name}, ${weatherData.location.country}`}
                        location={weatherData.location.localtime}
                      />
                      <WeatherIcon
                        icon={weatherData.current.condition.icon}
                        text={weatherData.current.condition.text}
                      />
                    </div>
                    <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
                      <WeatherItem
                        icon="Thermometer"
                        item={`${weatherData.current.temp_c}°C`}
                        secondaryItem="Sensación"
                        secondaryValue={`${weatherData.current.feelslike_c}°C`}
                      />

                      <WeatherItem
                        icon="Gauge"
                        item={`${weatherData.current.pressure_mb} hPa`}
                        secondaryItem="Presión"
                      />

                      <WeatherItem
                        icon="Wind"
                        item={`${weatherData.current.wind_kph} km/h`}
                        secondaryItem="Viento"
                      />

                      <WeatherItem
                        icon="Cloud"
                        item={`${weatherData.current.humidity}%`}
                        secondaryItem="Humedad"
                      />
                    </div>
                  </CardContent>
                </Card>
              </div>
            ) : (
              <div className="mt-12">
                <h3 className="mb-8 text-center text-xl font-semibold text-gray-800">
                  ¿Qué puedes hacer con ClimaApp?
                </h3>

                <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                  <HelpCard
                    description="Consulta la temperatura exacta en tiempo real de
                        cualquier ciudad."
                    icon="Sun"
                    title="Temperatura Actual"
                  />
                  <HelpCard
                    description="Información detallada sobre nubosidad, humedad y
                        condiciones actuales."
                    icon="Cloud"
                    title="Condiciones Climáticas"
                  />
                  <HelpCard
                    description="Conoce la velocidad y dirección del viento para
                        planificar tus actividades."
                    icon="Wind"
                    title="Velocidad del Viento"
                  />
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default HomeScreen;
