"use client";
import { useState } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/shared/ui/button";
import { AdminHeader } from "@/shared/ui/admin-page-header";
import { CategoryDialog } from "./dialog";

export const Header = ({ className }: { className?: string }) => {
  const t = useTranslations("Categories.header");
  const [open, setOpen] = useState(false);

  return (
    <>
      <AdminHeader
        title={t("title")}
        className={className}
        actions={<Button onClick={() => setOpen(true)}>{t("add")}</Button>}
      />

      <CategoryDialog
        isOpen={open}
        onSuccess={() => setOpen(false)}
        onClose={() => setOpen(false)}
      />
    </>
  );
};
