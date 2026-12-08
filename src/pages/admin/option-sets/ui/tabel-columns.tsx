import { Locale } from "next-intl";
import { OptionSet } from "@/entities/option-sets";
import { TableColumn } from "@/shared/ui/data-table";
import { ADMIN_ROUTES } from "@/shared/config/routes";
import { LocalizedNameField } from "@/shared";

type Translator = (key: LocalizedNameField) => string;

const cellLinkTo = (item: OptionSet): string =>
  ADMIN_ROUTES.optionSets.options(item.id);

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
