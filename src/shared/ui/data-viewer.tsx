"use client";
import { ReactNode, useState } from "react";
import { useRouter } from "next/navigation";
import { useSelection } from "../lib/hooks/use-selection";
import { cn } from "../lib/utils";
import { toast } from "./toast";
import { Button } from "./button";
import { SearchInput } from "./search-input";
import { DeleteDialog } from "./delete-dialog";
import { TableColumn, DataTable } from "./data-table";
import { useTranslations } from "next-intl";

type DataViewerProps<T extends { id: number }> = {
  className?: string;
  tableClassName?: string;
  items: T[];
  columns: TableColumn<T>[];
  getSearchText: (item: T) => string;

  deleteOne: (id: number) => Promise<unknown>;
  deleteMany: (ids: number[]) => Promise<unknown>;

  isActionsDisabled?: (item: T) => boolean;

  renderEditDialog: (props: {
    item: T;
    isOpen: boolean;
    close: () => void;
  }) => ReactNode;

  texts: {
    searchPlaceholder: string;
    emptySearchItems: (search: string) => string;
    emptyItems: string;
    deleteSelectedBtn: string;
    delete: {
      one: {
        confirmTitle: string;
        confirmDescription?: string;
        success: string;
        error: string;
      };
      many: {
        confirmTitle: string;
        confirmDescription?: string;
        success: string;
        error: string;
      };
    };
  };
};

export function DataViewer<T extends { id: number }>({
  className,
  tableClassName,
  items,
  columns,
  getSearchText,
  deleteOne,
  deleteMany,
  renderEditDialog,
  isActionsDisabled,
  texts,
}: DataViewerProps<T>) {
  const router = useRouter();
  const t = useTranslations("Common");
  const [searchValue, setSearchValue] = useState("");
  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
  const [deletedId, setDeletedId] = useState<number | null>(null);
  const [editingItem, setEditingItem] = useState<T | null>(null);

  const filtered = searchValue
    ? items.filter((i) =>
        getSearchText(i)
          .toLocaleLowerCase()
          .includes(searchValue.toLocaleLowerCase()),
      )
    : items;

  const {
    checkedItems,
    visibleChecked,
    toggleChecked,
    toggleCheckedAll,
    removeChecked,
  } = useSelection(filtered);

  const isSingle = deletedId !== null;
  const deleteTexts = isSingle ? texts.delete.one : texts.delete.many;

  const handleDelete = async () => {
    try {
      if (isSingle) {
        await deleteOne(deletedId);
        removeChecked([deletedId]);
      } else {
        const ids = visibleChecked.map(({ id }) => id);
        await deleteMany(ids);
        removeChecked(ids);
      }

      toast.add({
        type: "success",
        description: deleteTexts.success,
      });
      setOpenDeleteDialog(false);
      router.refresh();
    } catch {
      toast.add({
        type: "error",
        description: deleteTexts.error,
      });
    }
  };

  return (
    <div className={cn("space-y-4", className)}>
      <SearchInput
        value={searchValue}
        onChange={setSearchValue}
        placeholder={texts.searchPlaceholder}
      />

      <div className="flex max-h-100 border">
        <DataTable
          className={tableClassName}
          columns={columns}
          items={filtered}
          checkedItems={checkedItems}
          emptyText={
            items.length === 0
              ? texts.emptyItems
              : texts.emptySearchItems(searchValue)
          }
          onCheckedChange={toggleChecked}
          onAllCheckedChange={toggleCheckedAll}
          onEdit={(item) => {
            setEditingItem(item);
          }}
          onDelete={(id) => {
            setDeletedId(id);
            setOpenDeleteDialog(true);
          }}
          isActionsDisabled={isActionsDisabled}
        />
      </div>

      <div className="flex flex-wrap items-center justify-end gap-3">
        <p className="text-muted-foreground">
          {t("dataViewerSelected")}: {visibleChecked.length} / {filtered.length}
        </p>
        <Button
          type="button"
          variant="destructive"
          disabled={visibleChecked.length === 0}
          onClick={() => {
            setDeletedId(null);
            setOpenDeleteDialog(true);
          }}
        >
          {texts.deleteSelectedBtn}
        </Button>
      </div>

      <DeleteDialog
        open={openDeleteDialog}
        onOpenChange={setOpenDeleteDialog}
        onDelete={handleDelete}
        title={deleteTexts.confirmTitle}
        description={deleteTexts.confirmDescription}
      />

      {editingItem &&
        renderEditDialog({
          item: editingItem,
          isOpen: true,
          close: () => {
            setEditingItem(null);
          },
        })}
    </div>
  );
}
