import Weather from "@/components/Weather";

export default function WeatherRender() {
  return (
    <div id="weather-board" className="w-fit">
      <Weather
        city="Kraków"
        date="Wtorek · 18 sierpnia 2026"
        temperature={17.8}
        feelsLike={16.9}
        humidity={68}
        windSpeed={14}
        weatherCode={2}
        minTemperature={12.4}
        maxTemperature={19.2}
        precipitation={0}
      />

      <Weather
        city="Zamość"
        date="Wtorek · 18 sierpnia 2026"
        temperature={16.1}
        feelsLike={14.7}
        humidity={74}
        windSpeed={9}
        weatherCode={61}
        minTemperature={11.8}
        maxTemperature={17.5}
        precipitation={2.3}
      />
    </div>
  );
}
