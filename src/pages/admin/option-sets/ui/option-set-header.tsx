"use client";
import { Button } from "@/shared/ui/button";
import { useState } from "react";
import { cn } from "@/shared/lib/utils";
import { OptionSetDialog } from "./option-set-dialog";
import { useTranslations } from "next-intl";

export const Header = ({ className }: { className?: string }) => {
  const t = useTranslations("OptionSets.header");
  const [open, setOpen] = useState(false);

  return (
    <div
      className={cn(
        className,
        "border-b-border flex justify-between gap-10 border-b-2 py-4",
      )}
    >
      <h2 className="self-center text-2xl">{t("title")}</h2>
      <div>
        <Button onClick={() => setOpen(true)}>{t("add")}</Button>
      </div>

      <OptionSetDialog
        isOpen={open}
        onSuccess={() => setOpen(false)}
        onClose={() => setOpen(false)}
      />
    </div>
  );
};
