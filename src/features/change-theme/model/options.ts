import { SunIcon, MoonIcon, MonitorIcon } from "lucide-react";

export const themeOptions = [
  { value: "light", icon: SunIcon },
  { value: "dark", icon: MoonIcon },
  { value: "system", icon: MonitorIcon },
] as const;
