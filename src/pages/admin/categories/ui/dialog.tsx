"use client";
import { useTranslations } from "next-intl";
import { FormMode } from "@/shared/types/form-mode";
import {
  DialogContent,
  DialogHeader,
  Dialog,
  DialogTitle,
} from "@/shared/ui/dialog";
import { CategoryWithImages } from "@/entities/categories";
import { CategoryForm } from "./form";

type CategoryDialogProps = {
  isOpen?: boolean;
  mode?: FormMode<{ item: CategoryWithImages }>;
  onClose: () => void;
  onSuccess?: () => void;
};

export const CategoryDialog = ({
  mode = { type: "add" },
  isOpen = false,
  onClose,
  onSuccess,
}: CategoryDialogProps) => {
  const isEdit = mode.type === "edit";
  const t = useTranslations("Categories.dialog");

  return (
    <Dialog
      open={isOpen}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <DialogContent>
        <DialogHeader>
          <DialogTitle className="text-xl">
            {t(isEdit ? "title.edit" : "title.add")}
          </DialogTitle>
        </DialogHeader>

        {isEdit ? (
          <CategoryForm
            key={mode.item.id}
            mode={{
              type: mode.type,
              id: mode.item.id,
              defaultValues: {
                ...mode.item,
                image: mode.item.images[0]
                  ? { type: "existing", ...mode.item.images[0] }
                  : undefined,
              },
            }}
            onSuccess={onSuccess}
          />
        ) : (
          <CategoryForm key="new" onSuccess={onSuccess} />
        )}
      </DialogContent>
    </Dialog>
  );
};
