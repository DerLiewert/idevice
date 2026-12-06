"use client";
import { useLocale, useTranslations } from "next-intl";
import { deleteOptionSet, deleteOptionSets } from "@/entities/option-sets";
import { type OptionSet } from "@/entities/option-sets";
import { DataViewer } from "@/shared/ui/data-viewer";
import { getOptionSetColumns } from "./tabel-columns";
import { OptionSetDialog } from "./dialog";

type DataViewerProps = {
  className?: string;
  items: OptionSet[];
};

export const OptionSetsViewer = ({ items, className }: DataViewerProps) => {
  const locale = useLocale();
  const t = useTranslations("OptionSets.dataViewer");
  const colsTranslations = useTranslations("OptionSets.dataViewer.cols");
  const columns = getOptionSetColumns((key) => colsTranslations(key), locale);

  return (
    <DataViewer<OptionSet>
      className={className}
      items={items}
      columns={columns}
      deleteOne={deleteOptionSet}
      deleteMany={deleteOptionSets}
      isActionsDisabled={(item) => item.is_system}
      renderEditDialog={({ item, isOpen, close }) => (
        <OptionSetDialog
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
