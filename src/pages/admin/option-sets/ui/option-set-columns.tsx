import { OptionSet } from "@/entities/option-sets/model/types";
import { TableColumn } from "@/shared/ui/data-table";

type Translator = (key: "name_en" | "name_uk" | "name_ru") => string;

export const getOptionSetColumns = (
  t: Translator,
): TableColumn<OptionSet>[] => [
  {
    key: "name_en",
    headContent: t("name_en"),
    cellContent: (set) => set.name_en,
  },
  {
    key: "name_uk",
    headContent: t("name_uk"),
    cellContent: (set) => set.name_uk,
  },
  {
    key: "name_ru",
    headContent: t("name_ru"),
    cellContent: (set) => set.name_ru,
  },
];
