import {
  PiSunLight,
  PiCloudSunLight,
  PiCloudLight,
  PiCloudFogLight,
  PiDropLight,
  PiCloudRainLight,
  PiCloudSnowLight,
  PiCloudLightningLight,
} from "react-icons/pi";

type WeatherIconProps = {
  code: number;
  className?: string;
};

function iconFor(code: number) {
  if (code === 0) return { Icon: PiSunLight, color: "text-amber-400" };
  if (code === 1 || code === 2) return { Icon: PiCloudSunLight, color: "text-amber-300" };
  if (code === 3) return { Icon: PiCloudLight, color: "text-slate-300" };
  if (code === 45 || code === 48) return { Icon: PiCloudFogLight, color: "text-slate-300" };
  if (code >= 51 && code <= 57) return { Icon: PiDropLight, color: "text-cyan-400" };
  if ((code >= 61 && code <= 67) || (code >= 80 && code <= 82))
    return { Icon: PiCloudRainLight, color: "text-cyan-400" };
  if ((code >= 71 && code <= 77) || code === 85 || code === 86)
    return { Icon: PiCloudSnowLight, color: "text-sky-200" };
  if (code >= 95) return { Icon: PiCloudLightningLight, color: "text-fuchsia-400" };
  return { Icon: PiCloudLight, color: "text-slate-300" };
}

export default function WeatherIcon({ code, className = "h-16 w-16" }: WeatherIconProps) {
  const { Icon, color } = iconFor(code);
  return <Icon className={`${className} ${color}`} />;
}
