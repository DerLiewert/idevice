"use client";
import { useTranslations } from "next-intl";
import { type Option } from "@/entities/options";
import { deleteOption, deleteOptions } from "@/entities/options";
import { DataViewer } from "@/shared/ui/data-viewer";
import { getOptionsColumns } from "./tabel-columns";
import { OptionsDialog } from "./dialog";

type DataViewerProps = {
  className?: string;
  optionSetId: number;
  items: Option[];
};

export const OptionsViewer = ({
  items,
  optionSetId,
  className,
}: DataViewerProps) => {
  const t = useTranslations("Options.dataViewer");
  const colsTranslations = useTranslations("Options.dataViewer.cols");
  const columns = getOptionsColumns(colsTranslations).filter(
    (column) => optionSetId === 1 || column.key !== "hex",
  );

  return (
    <DataViewer<Option>
      className={className}
      items={items}
      columns={columns}
      deleteOne={deleteOption}
      deleteMany={deleteOptions}
      renderEditDialog={({ item, isOpen, close }) => (
        <OptionsDialog
          mode={{ type: "edit", item }}
          isOpen={isOpen}
          onClose={close}
          onSuccess={close}
          optionSetId={optionSetId}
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
