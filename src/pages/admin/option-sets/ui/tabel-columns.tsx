import { OptionSet } from "@/entities/option-sets/model/types";
import { LocalizedNameField } from "@/shared/types";
import { TableColumn } from "@/shared/ui/data-table";
import { Locale } from "next-intl";

type Translator = (key: LocalizedNameField) => string;

const cellLinkTo = (item: OptionSet): string => `/admin/option-sets/${item.id}`;

export const getOptionSetColumns = (
  t: Translator,
  locale: Locale,
): TableColumn<OptionSet>[] => [
  {
    key: "name_en",
    headContent: t("name_en"),
    cellContent: (item) => item.name_en,
    cellLinkTo: locale === "en" ? cellLinkTo : undefined,
  },
  {
    key: "name_uk",
    headContent: t("name_uk"),
    cellContent: (item) => item.name_uk,
    cellLinkTo: locale === "uk" ? cellLinkTo : undefined,
  },
  {
    key: "name_ru",
    headContent: t("name_ru"),
    cellContent: (item) => item.name_ru,
    cellLinkTo: locale === "ru" ? cellLinkTo : undefined,
  },
];
