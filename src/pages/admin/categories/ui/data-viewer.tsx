"use client";
import { useTranslations } from "next-intl";
// import { deleteOption, deleteOptions } from "@/entities/options";
import { DataViewer } from "@/shared/ui/data-viewer";
import { getCategoriesColumns } from "./tabel-columns";
import { CategoryWithImages } from "@/entities/categories";
import { CategoryDialog } from "./dialog";
// import { OptionsDialog } from "./dialog";

type DataViewerProps = {
  className?: string;
  items: CategoryWithImages[];
};

export const CategoriesViewer = ({
  items,
  className,
}: DataViewerProps) => {
  const t = useTranslations("Categories.dataViewer");
  const colsTranslations = useTranslations('Categories.dataViewer.cols'); 
  const columns = getCategoriesColumns(colsTranslations)

  return (
    <DataViewer<CategoryWithImages>
      className={className}
      items={items}
      columns={columns}
      deleteOne={(()=>{} )as any}
      deleteMany={(()=>{} )as any}
      // deleteOne={deleteOption}
      // deleteMany={deleteOptions}
      renderEditDialog={({ item, isOpen, close }) => (
        <CategoryDialog
          mode={{ type: "edit", item }}
          isOpen={isOpen}
          onClose={close}
          onSuccess={close}
        />
      )}

      texts={{
        emptyItems: t("emptyItems"),
        deleteSelectedBtn: t("deleteSelectedBtn"),

        delete: {
          one: {
            confirmTitle: t("delete.one.confirmTitle"),
            confirmDescription: t("delete.one.confirmDescription"),
            success: t("delete.one.success"),
            error: t("delete.one.error"),
          },
          many: {
            confirmTitle: t("delete.many.confirmTitle"),
            confirmDescription: t("delete.many.confirmDescription"),
            success: t("delete.many.success"),
            error: t("delete.many.error"),
          },
        },
      }}
    />
  );
};
