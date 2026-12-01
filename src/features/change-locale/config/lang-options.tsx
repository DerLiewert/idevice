import type { StaticImageData } from "next/image";
import enIcon from "../assets/en.svg";
import ukIcon from "../assets/uk.svg";
import ruIcon from "../assets/ru.svg";

type LangOption = {
  value: "en" | "uk" | "ru";
  label: string;
  shortLabel: string;
  icon: StaticImageData;
};

export const LangOptions: LangOption[] = [
  {
    value: "en",
    label: "English",
    shortLabel: "ENG",
    icon: enIcon,
  },
  {
    value: "uk",
    label: "Українська",
    shortLabel: "УКР",
    icon: ukIcon,
  },
  {
    value: "ru",
    label: "Русский",
    shortLabel: "РУС",
    icon: ruIcon,
  },
];
