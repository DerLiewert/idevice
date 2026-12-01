"use client";
import Image from "next/image";
import { useLocale } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import {
  SelectContent,
  Select,
  SelectTrigger,
  SelectValue,
  SelectGroup,
  SelectLabel,
  SelectItem,
} from "@/shared/ui/select";
import { Field } from "@/shared/ui/field";
import { LangOptions } from "../config/lang-options";

export const LanguageSwitcher = () => {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();

  const handleChange = (target: (typeof LangOptions)[number] | null) => {
    if (!target) return;

    const nextLocale = routing.locales.find((item) => item === target.value);

    if (!nextLocale) return;

    router.replace(pathname, { locale: nextLocale }); //меняет язык, сохраняя страницу
  };

  return (
    <div className="relative">
      <Field className="w-fit min-w-20">
        <Select
          value={LangOptions.find((lang) => lang.value === locale)}
          items={LangOptions}
          onValueChange={handleChange}
        >
          <SelectTrigger isArrow={false}>
            <SelectValue>
              {(item: (typeof LangOptions)[number]) => (
                <span className="flex items-center gap-2">
                  <div className="text-muted-foreground hover:bg-primary/5 hover:text-primary dark:hover:bg-primary/5 dark:hover:text-primary flex h-5.5 w-5.5 cursor-pointer items-center justify-center rounded-full border transition">
                    <Image
                      src={item.icon}
                      alt="language"
                      width={20}
                      height={20}
                      className="h-5 w-5 shrink-0 cursor-pointer rounded-full object-cover"
                    />
                  </div>
                  <span>{item.shortLabel}</span>
                </span>
              )}
            </SelectValue>
          </SelectTrigger>
          <SelectContent>
            {LangOptions.map((lang) => (
              <SelectItem key={lang.value} value={lang} isMark={false}>
                <span className="flex items-center gap-2">
                  <div className="text-muted-foreground hover:bg-primary/5 hover:text-primary dark:hover:bg-primary/5 dark:hover:text-primary flex h-5.5 w-5.5 cursor-pointer items-center justify-center rounded-full border transition">
                    <Image
                      src={lang.icon}
                      alt="language"
                      width={20}
                      height={20}
                      className="h-5 w-5 shrink-0 cursor-pointer rounded-full object-cover"
                    />
                  </div>
                  <span>{lang.label}</span>
                </span>
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </Field>
    </div>
  );
};
