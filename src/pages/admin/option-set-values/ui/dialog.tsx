"use client";

import { Option } from "@/entities/options/model/types";
import { FormMode } from "@/shared/types/form-mode";
import {
  DialogContent,
  DialogHeader,
  Dialog,
  DialogTitle,
} from "@/shared/ui/dialog";

import { useTranslations } from "next-intl";
import { OptionsForm } from "./form";

type OptionsDialogProps = {
  optionSetId: number;
  isOpen?: boolean;
  mode?: FormMode<{ item: Option }>;
  onClose: () => void;
  onSuccess?: () => void;
};

export const OptionsDialog = ({
  optionSetId,
  mode = { type: "add" },
  isOpen = false,
  onClose,
  onSuccess,
}: OptionsDialogProps) => {
  const isEdit = mode.type === "edit";
  const t = useTranslations("Options.dialog");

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
          <OptionsForm
            key={mode.item.id}
            optionSetId={optionSetId}
            mode={{
              type: mode.type,
              id: mode.item.id,
              defaultValues: mode.item,
            }}
            onSuccess={onSuccess}
          />
        ) : (
          <OptionsForm key="new" optionSetId={optionSetId} onSuccess={onSuccess} />
        )}
      </DialogContent>
    </Dialog>
  );
};
