export const LOCALIZED_NAME_FIELDS = {
  name_en: "en",
  name_uk: "uk",
  name_ru: "ru",
} as const;

export type LocalizedNameField = keyof typeof LOCALIZED_NAME_FIELDS;
