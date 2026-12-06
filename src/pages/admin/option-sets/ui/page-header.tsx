"use client";
import { useState } from "react";
import { useTranslations } from "next-intl";
import { cn } from "@/shared/lib/utils";
import { Button } from "@/shared/ui/button";
import { OptionSetDialog } from "./dialog";

export const Header = ({ className }: { className?: string }) => {
  const t = useTranslations("OptionSets.header");
  const [open, setOpen] = useState(false);

  return (
    <div
      className={cn(
        "border-b-border flex justify-between gap-10 border-b-2 py-4",
        className,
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
