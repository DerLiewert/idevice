"use client";
import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { OptionSet } from "@/entities/option-sets/model/types";
import { AdminHeader } from "@/shared/ui/admin-page-header";
import { Button } from "@/shared/ui/button";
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
  const t = useTranslations("Options.header");
  const [open, setOpen] = useState(false);

  return (
    <>
      <AdminHeader
        title={`${t("title")} / ${item[`name_${locale}`]}`}
        className={className}
        actions={<Button onClick={() => setOpen(true)}>{t("add")}</Button>}
      />

      <OptionsDialog
        isOpen={open}
        optionSetId={optionSetId}
        onSuccess={() => setOpen(false)}
        onClose={() => setOpen(false)}
      />
    </>
  );
};
