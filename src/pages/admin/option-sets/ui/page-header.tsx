"use client";
import { useState } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/shared/ui/button";
import { AdminHeader } from "@/shared/ui/admin-page-header";
import { OptionSetDialog } from "./dialog";

export const Header = ({ className }: { className?: string }) => {
  const t = useTranslations("OptionSets.header");
  const [open, setOpen] = useState(false);

  return (
    <>
      <AdminHeader
        title={t("title")}
        className={className}
        actions={
          <Button onClick={() => setOpen(true)}>
            {t("add")}
          </Button>
        }
      />

      <OptionSetDialog
        isOpen={open}
        onSuccess={() => setOpen(false)}
        onClose={() => setOpen(false)}
      />
    </>
  );
};