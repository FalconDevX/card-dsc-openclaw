import WeatherIcon from "@/components/WeatherIcon";

const WEATHER_CODE_LABELS: Record<number, string> = {
  0: "Bezchmurnie",
  1: "Przeważnie bezchmurnie",
  2: "Częściowe zachmurzenie",
  3: "Pochmurno",
  45: "Mgła",
  48: "Mgła osadzająca szron",
  51: "Mżawka słaba",
  53: "Mżawka umiarkowana",
  55: "Mżawka intensywna",
  61: "Deszcz słaby",
  63: "Deszcz umiarkowany",
  65: "Deszcz intensywny",
  71: "Śnieg słaby",
  73: "Śnieg umiarkowany",
  75: "Śnieg intensywny",
  80: "Przelotny deszcz",
  81: "Przelotny deszcz umiarkowany",
  82: "Przelotny deszcz gwałtowny",
  95: "Burza",
  96: "Burza z gradem",
  99: "Burza z silnym gradem",
};

type WeatherProps = {
  city: string;
  date: string;
  temperature: number;
  feelsLike: number;
  humidity: number;
  windSpeed: number;
  weatherCode: number;
  minTemperature: number;
  maxTemperature: number;
  precipitation: number;
};

export default function Weather({
  city,
  date,
  temperature,
  feelsLike,
  humidity,
  windSpeed,
  weatherCode,
  minTemperature,
  maxTemperature,
  precipitation,
}: WeatherProps) {
  const weatherLabel = WEATHER_CODE_LABELS[weatherCode] ?? "Brak danych";

  return (
    <div className="w-[420px] rounded-xl border border-zinc-800 bg-zinc-950 p-6 font-[family-name:var(--font-geist-mono)]">
      <div className="text-xl font-semibold text-white">
        {city}
      </div>

      <div className="mt-1 text-sm text-zinc-500">
        {date}
      </div>

      <div className="mt-8 flex items-start justify-between">
        <div className="flex items-start">
          <span className="text-[56px] font-medium leading-none tracking-[-0.07em] text-white">
            {temperature.toFixed(1)}
          </span>

          <span className="ml-2 mt-1 text-base text-zinc-400">
            °C
          </span>
        </div>

        <WeatherIcon code={weatherCode} className="h-16 w-16" />
      </div>

      <div className="mt-2 text-xs text-zinc-500">
        odczuwalna {feelsLike.toFixed(1)}°C · {weatherLabel}
      </div>

      <div className="mt-6 grid grid-cols-2 gap-4 border-t border-zinc-800 pt-4">
        <div>
          <div className="text-xs text-zinc-500">Min / Maks</div>
          <div className="mt-1 text-sm text-white">
            {minTemperature.toFixed(1)}° / {maxTemperature.toFixed(1)}°
          </div>
        </div>

        <div>
          <div className="text-xs text-zinc-500">Wilgotność</div>
          <div className="mt-1 text-sm text-white">{humidity}%</div>
        </div>

        <div>
          <div className="text-xs text-zinc-500">Wiatr</div>
          <div className="mt-1 text-sm text-white">{windSpeed.toFixed(0)} km/h</div>
        </div>

        <div>
          <div className="text-xs text-zinc-500">Opady</div>
          <div className="mt-1 text-sm text-white">{precipitation.toFixed(1)} mm</div>
        </div>
      </div>
    </div>
  );
}
