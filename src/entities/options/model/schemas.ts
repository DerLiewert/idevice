import z from "zod";
import type { useTranslations } from "next-intl";

type SchemaTranslator = ReturnType<typeof useTranslations<"Options.form">>;

export function createOptionsSchema(optionSetId: number, t: SchemaTranslator) {
  const requiredName = z.string().trim().min(1, t("name.validation.required"));

  return z
    .object({
      name_en: requiredName,
      name_ru: requiredName,
      name_uk: requiredName,
      value: z.string().trim().min(1, t("value.validation.required")),
      hex: z
        .string()
        .trim()
        .transform((value) => (value === "" ? undefined : value))
        .nullish()
        .pipe(
          z
            .string()
            .regex(/^#[0-9A-Fa-f]{6}$/, t("hex.validation.invalid"))
            .optional(),
        ),
    })
    .superRefine((data, ctx) => {
      if (optionSetId === 1 && !data.hex) {
        ctx.addIssue({
          code: "custom",
          path: ["hex"],
          message: t("hex.validation.required"),
        });
      }
    });
}

export type OptionsFormInput = z.input<ReturnType<typeof createOptionsSchema>>;
export type OptionsFormData = z.output<ReturnType<typeof createOptionsSchema>>;
