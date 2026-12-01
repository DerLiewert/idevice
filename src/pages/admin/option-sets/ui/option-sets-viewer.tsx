"use client";
import { DataViewer } from "@/shared/ui/data-viewer";
import { OptionSet } from "@/entities/option-sets/model/types";
import { getOptionSetColumns } from "./option-set-columns";
import { OptionSetDialog } from "./option-set-dialog";
import {
  deleteOptionSet,
  deleteOptionSets,
} from "@/entities/option-sets/api/delete-option-sets";
import { useTranslations } from "next-intl";

type DataViewerProps = {
  className?: string;
  items: OptionSet[];
};

export const OptionSetsViewer = ({ items, className }: DataViewerProps) => {
  const t = useTranslations("OptionSets.viewer");
  const colsTranslations = useTranslations("OptionSets.viewer.cols");
  const columns = getOptionSetColumns((key) => colsTranslations(key));

  return (
    <DataViewer<OptionSet>
      className={className}
      tableClassName="table-fixed"
      items={items}
      columns={columns}
      getSearchText={(set) => set.name_en}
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
        searchPlaceholder: t("searchPlaceholder"),
        emptySearchItems: (q) => t("emptySearchItems", { query: q }),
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
