import z from "zod";

import type { useTranslations } from "next-intl";

type Translator = ReturnType<typeof useTranslations<"OptionSets.validation">>;

export function createOptionSetSchema(t: Translator) {
  const requiredName = z.string().trim().min(1, t("requiredName"));

  return z.object({
    name_en: requiredName,
    name_ru: requiredName,
    name_uk: requiredName,
  });
}

export type OptionSetFormData = z.infer<
  ReturnType<typeof createOptionSetSchema>
>;
