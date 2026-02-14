import { useQuery } from "@tanstack/react-query";
import { WeatherQuery } from "../axios/weather";
import { WeatherCard } from "../components/WeatherCard";
import { WeatherSkeleton } from "../components/sceleton";
import { useWeatherStore } from "../store/searchStore";

export const WeatherApp = () => {
  const { city } = useWeatherStore()
  const { data: weather, isLoading, error } = useQuery({
    queryKey: ["weather", city],
    queryFn: () => WeatherQuery(city),
    enabled: !!city, 
  });

  if (isLoading) return <WeatherSkeleton />;
  if (error) return <div className="error-msg">Город "{city}" не найден</div>;
  if (!weather) return null;

  return (
    <div className="weather-page">
      <WeatherCard weather={weather} />
    </div>
  );
};
