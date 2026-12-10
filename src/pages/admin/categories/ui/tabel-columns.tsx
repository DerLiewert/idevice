import { TableColumn } from "@/shared/ui/data-table";
import { CategoryWithImages } from "@/entities/categories";
import { ImageIcon } from "lucide-react";
import { CategoryImageCell } from "./image-cell";
import { useLocale } from "next-intl";
import { LocalizedNameField } from "@/shared";
import { ADMIN_ROUTES } from "@/shared/config/routes";

type Translator = (key: Exclude<keyof CategoryWithImages, "id">) => string;

export const getCategoriesColumns = (
  t: Translator,
): TableColumn<CategoryWithImages>[] => {
  const locale = useLocale();
  const name = `name_${locale}` as LocalizedNameField;
  return [
    {
      key: "image",
      headContent: <ImageIcon size="18" className="mx-auto" />,
      headClassName: "w-15 min-w-15",
      cellContent: (category) => <CategoryImageCell category={category} />,
    },
    {
      key: name,
      headContent: t(name),
      cellContent: (item) => item[name],
      cellLinkTo: (item: CategoryWithImages) =>
        ADMIN_ROUTES.categories.specifications(item.id),
    },
    // {
    //   key: "name_en",
    //   headContent: t("name_en"),
    //   cellContent: (item) => item.name_en,
    // },
    // {
    //   key: "name_uk",
    //   headContent: t("name_uk"),
    //   cellContent: (item) => item.name_uk,
    // },
    // {
    //   key: "name_ru",
    //   headContent: t("name_ru"),
    //   cellContent: (item) => item.name_ru,
    // },
    {
      key: "slug",
      headContent: t("slug"),
      cellContent: (item) => item.slug,
    },
  ];
};
