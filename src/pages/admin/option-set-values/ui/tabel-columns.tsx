import { Option } from "@/entities/options/model/types";
import { TableColumn } from "@/shared/ui/data-table";
import { LocalizedNameField } from "@/shared/types";

type Translator = (key: LocalizedNameField) => string;

export const getOptionsColumns = (t: Translator): TableColumn<Option>[] => [
  {
    key: "name_en",
    headContent: t("name_en"),
    cellContent: (item) => item.name_en,
  },
  {
    key: "name_uk",
    headContent: t("name_uk"),
    cellContent: (item) => item.name_uk,
  },
  {
    key: "name_ru",
    headContent: t("name_ru"),
    cellContent: (item) => item.name_ru,
  },
  {
    key: "value",
    headContent: "Значение",
    cellContent: (item) => item.value,
  },
  {
    key: "hex",
    headContent: "HEX",
    cellContent: (item) =>
      item.hex ? (
        <p className="flex items-center gap-2">
          <span
            className="size-4 rounded-sm border shrink-0"
            style={{ backgroundColor: item.hex }}
          />
          {item.hex}
        </p>
      ) : (
        "—"
      ),
  },
];
