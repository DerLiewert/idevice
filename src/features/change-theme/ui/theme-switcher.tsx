"use client";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/ui/select";
import { SidebarMenuButton } from "@/shared/ui/sidebar";
import { useTheme } from "@teispace/next-themes";
import { SunMoon } from "lucide-react";

import { ThemeOptions } from "../model/options";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";

export type SwitcherVariant = "sidebar" | "compact";

type ThemeSwitcherProps = {
  variant?: SwitcherVariant;
};

export function ThemeSwitcher({ variant = "compact" }: ThemeSwitcherProps) {
  // const [mounted, setMounted] = useState(false);

  // useEffect(() => {
  //   setMounted(true);
  // }, []);

  const t = useTranslations("Common.theme");
  const { theme, setTheme } = useTheme();

  // if (!mounted) return <>Skeleton</>;

  const currentTheme =
    ThemeOptions.find((item) => item.value === theme) ?? ThemeOptions[2];

  const CurrentIcon = currentTheme.icon;

  return (
    <Select
      value={currentTheme.value}
      onValueChange={(value) => {
        if (value) setTheme(value);
      }}
    >
      {variant === "sidebar" ? (
        <SidebarMenuButton
          render={<SelectTrigger isArrow />}
          tooltip={`${t("label")}: ${t(currentTheme.value)}`}
        >
          <currentTheme.icon className="size-4 shrink-0" />
          <span>{t(currentTheme.value)}</span>
        </SidebarMenuButton>
      ) : (
        <SelectTrigger isArrow={false} className="w-fit">
          <SelectValue>
            {() => <CurrentIcon className="size-4 shrink-0" />}
          </SelectValue>
        </SelectTrigger>
      )}

      <SelectContent>
        {ThemeOptions.map((item) => {
          const Icon = item.icon;

          return (
            <SelectItem key={item.value} value={item.value} isMark={false}>
              <span className="flex items-center gap-2">
                <Icon className="size-4" />
                {t(item.value)}
              </span>
            </SelectItem>
          );
        })}
      </SelectContent>
    </Select>
  );
}
