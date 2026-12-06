"use client";
import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { OptionSet } from "@/entities/option-sets/model/types";
import { Button } from "@/shared/ui/button";
import { cn } from "@/shared/lib/utils";
import { OptionsDialog } from "./dialog";

type OptionSetDetailsHeaderProps = {
  optionSetId: number;
  item: OptionSet;
  className?: string;
};

export const OptionsHeader = ({
  optionSetId,
  item,
  className,
}: OptionSetDetailsHeaderProps) => {
  const locale = useLocale();
  const t = useTranslations("Options");
  const [open, setOpen] = useState(false);

  return (
    <div
      className={cn(
        className,
        "border-b-border flex justify-between gap-10 border-b-2 py-4",
      )}
    >
      <h2 className="self-center text-2xl">
        {t('header.title')} / {item[`name_${locale}`]}
      </h2>
      <div>
        <Button onClick={() => setOpen(true)}>{t("header.add")}</Button>
      </div>

      <OptionsDialog
        isOpen={open}
        optionSetId={optionSetId}
        onSuccess={() => setOpen(false)}
        onClose={() => setOpen(false)}
      />
    </div>
  );
};
