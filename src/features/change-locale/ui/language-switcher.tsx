"use client";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import {
  SelectContent,
  Select,
  SelectTrigger,
  SelectValue,
  SelectItem,
} from "@/shared/ui/select";
import { LangOptions } from "../config/lang-options";
import { SidebarMenuButton } from "@/shared/ui/sidebar";

export type SwitcherVariant = "sidebar" | "compact";

type LanguageSwitcherProps = {
  variant?: SwitcherVariant;
};

export function LanguageSwitcher({
  variant = "compact",
}: LanguageSwitcherProps) {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const t = useTranslations('Common.locale')

  const currentLang = LangOptions.find((lang) => lang.value === locale)!;

  const handleChange = (target: (typeof LangOptions)[number] | null) => {
    if (!target) return;

    const nextLocale = routing.locales.find((item) => item === target.value);

    if (!nextLocale) return;

    router.replace(pathname, { locale: nextLocale });
  };

  return (
    <Select
      value={currentLang}
      items={LangOptions}
      onValueChange={handleChange}
    >
      {variant === "sidebar" ? (
        <SidebarMenuButton
          render={<SelectTrigger isArrow />}
          tooltip={`${t('label')}: ${currentLang.label}`}
        >
          <Image
            src={currentLang.icon}
            alt={currentLang.label}
            width={16}
            height={16}
            className="size-4 shrink-0 rounded-full object-cover"
          />

          <span>{currentLang.label}</span>
        </SidebarMenuButton>
      ) : (
        <SelectTrigger isArrow={false} className="w-fit">
          <SelectValue>
            {(item: (typeof LangOptions)[number]) => (
              <span className="flex items-center gap-2">
                <Image
                  src={item.icon}
                  alt={item.label}
                  width={16}
                  height={16}
                  className="size-4 shrink-0 rounded-full object-cover"
                />

                <span>{item.shortLabel}</span>
              </span>
            )}
          </SelectValue>
        </SelectTrigger>
      )}

      <SelectContent>
        {LangOptions.map((lang) => (
          <SelectItem key={lang.value} value={lang} isMark={false}>
            <span className="flex items-center gap-2">
              <Image
                src={lang.icon}
                alt={lang.label}
                width={16}
                height={16}
                className="size-4 rounded-full object-cover"
              />

              {lang.label}
            </span>
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
