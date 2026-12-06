import z from "zod";
import type { useTranslations } from "next-intl";

type SchemaTranslator  = ReturnType<typeof useTranslations<"OptionSets.form">>;

export function createOptionSetSchema(t: SchemaTranslator) {
  const requiredName = z.string().trim().min(1, t('name.validation.required'));

  return z.object({
    name_en: requiredName,
    name_ru: requiredName,
    name_uk: requiredName,
  });
}

export type OptionSetFormInput = z.input<
  ReturnType<typeof createOptionSetSchema>
>;

export type OptionSetFormData = z.output<
  ReturnType<typeof createOptionSetSchema>
>;
