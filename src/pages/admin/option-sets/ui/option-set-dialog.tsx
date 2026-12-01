"use client";

import { OptionSet } from "@/entities/option-sets/model/types";
import { FormMode } from "@/shared/types/form-mode";
import {
  DialogContent,
  DialogHeader,
  Dialog,
  DialogTitle,
} from "@/shared/ui/dialog";

import { OptionSetForm } from "./option-set-form";
import { useTranslations } from "next-intl";

type OptionSetDialogProps = {
  isOpen?: boolean;
  mode?: FormMode<{ item: OptionSet }>;
  onClose: () => void;
  onSuccess?: () => void;
};

export const OptionSetDialog = ({
  mode = { type: "add" },
  isOpen = false,
  onClose,
  onSuccess,
}: OptionSetDialogProps) => {
  const isEdit = mode.type === "edit";
  const t = useTranslations("OptionSets.form");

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
            {t(isEdit ? "title.add" : "title.edit")}
          </DialogTitle>
        </DialogHeader>

        {isEdit ? (
          <OptionSetForm
            key={mode.item.id}
            mode={{
              type: mode.type,
              id: mode.item.id,
              defaultValues: mode.item,
            }}
            onSuccess={onSuccess}
          />
        ) : (
          <OptionSetForm key="new" onSuccess={onSuccess} />
        )}
      </DialogContent>
    </Dialog>
  );
};
