import React, { useEffect, useState } from 'react';
import { Cloud, CloudRain, Sun, Wind, Droplets } from 'lucide-react';

interface WeatherData {
  temp: number;
  condition: string;
  humidity: number;
  windSpeed: number;
  location: string;
  icon: string;
}

const Weather: React.FC = () => {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Get user's location
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const { latitude, longitude } = position.coords;
          try {
            // Using Open-Meteo API (free, no API key required)
            const response = await fetch(
              `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m&timezone=auto`
            );
            const data = await response.json();
            const current = data.current;

            // Get location name using reverse geocoding (optional)
            const locationResponse = await fetch(
              `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`
            );
            const locationData = await locationResponse.json();
            const location = locationData.address?.city || locationData.address?.town || 'Current Location';

            // Map weather codes to conditions
            const weatherConditions: { [key: number]: string } = {
              0: 'Clear',
              1: 'Partly Cloudy',
              2: 'Cloudy',
              3: 'Overcast',
              45: 'Foggy',
              48: 'Foggy',
              51: 'Light Drizzle',
              53: 'Moderate Drizzle',
              55: 'Heavy Drizzle',
              61: 'Slight Rain',
              63: 'Moderate Rain',
              65: 'Heavy Rain',
              71: 'Slight Snow',
              73: 'Moderate Snow',
              75: 'Heavy Snow',
              77: 'Snow Grains',
              80: 'Slight Rain Showers',
              81: 'Moderate Rain Showers',
              82: 'Violent Rain Showers',
              85: 'Slight Snow Showers',
              86: 'Heavy Snow Showers',
              95: 'Thunderstorm',
              96: 'Thunderstorm with Hail',
              99: 'Thunderstorm with Hail',
            };

            setWeather({
              temp: Math.round(current.temperature_2m),
              condition: weatherConditions[current.weather_code] || 'Unknown',
              humidity: current.relative_humidity_2m,
              windSpeed: Math.round(current.wind_speed_10m),
              location,
              icon: current.weather_code < 3 ? 'sunny' : current.weather_code < 50 ? 'cloudy' : 'rainy',
            });
            setLoading(false);
          } catch (err) {
            setError('Failed to fetch weather data');
            setLoading(false);
          }
        },
        () => {
          // Default to a location if geolocation fails
          setWeather({
            temp: 22,
            condition: 'Clear',
            humidity: 65,
            windSpeed: 10,
            location: 'Default Location',
            icon: 'sunny',
          });
          setLoading(false);
        }
      );
    } else {
      setError('Geolocation not supported');
      setLoading(false);
    }
  }, []);

  const getWeatherIcon = (icon: string) => {
    switch (icon) {
      case 'sunny':
        return <Sun className="w-16 h-16 text-yellow-400" />;
      case 'cloudy':
        return <Cloud className="w-16 h-16 text-gray-400" />;
      case 'rainy':
        return <CloudRain className="w-16 h-16 text-blue-400" />;
      default:
        return <Sun className="w-16 h-16 text-yellow-400" />;
    }
  };

  if (loading) {
    return (
      <div className="glass-card neumorphism p-8 rounded-lg max-w-md mx-auto flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (error || !weather) {
    return (
      <div className="glass-card neumorphism p-8 rounded-lg max-w-md mx-auto">
        <p className="text-red-500 text-center">{error || 'Failed to load weather'}</p>
      </div>
    );
  }

  return (
    <div className="glass-card neumorphism p-8 rounded-lg max-w-md mx-auto">
      <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-6 text-center">
        Weather
      </h3>

      {/* Location */}
      <div className="text-center mb-6">
        <p className="text-sm text-gray-600 dark:text-gray-400">{weather.location}</p>
      </div>

      {/* Weather Icon and Temperature */}
      <div className="flex items-center justify-center mb-8">
        <div className="flex flex-col items-center">
          {getWeatherIcon(weather.icon)}
          <div className="text-5xl font-bold text-blue-600 dark:text-blue-400 mt-4">
            {weather.temp}°C
          </div>
          <div className="text-lg text-gray-600 dark:text-gray-400 mt-2">
            {weather.condition}
          </div>
        </div>
      </div>

      {/* Weather Details */}
      <div className="grid grid-cols-2 gap-4">
        {/* Humidity */}
        <div className="flex flex-col items-center p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
          <Droplets className="w-6 h-6 text-blue-500 mb-2" />
          <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
            {weather.humidity}%
          </div>
          <div className="text-xs text-gray-600 dark:text-gray-400 mt-1">
            Humidity
          </div>
        </div>

        {/* Wind Speed */}
        <div className="flex flex-col items-center p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
          <Wind className="w-6 h-6 text-green-500 mb-2" />
          <div className="text-2xl font-bold text-green-600 dark:text-green-400">
            {weather.windSpeed} km/h
          </div>
          <div className="text-xs text-gray-600 dark:text-gray-400 mt-1">
            Wind Speed
          </div>
        </div>
      </div>

      {/* Note */}
      <div className="mt-6 text-center text-xs text-gray-500 dark:text-gray-500">
        <p>Weather data updated in real-time</p>
        <p>Location-based using your device</p>
      </div>
    </div>
  );
};

export default Weather;
