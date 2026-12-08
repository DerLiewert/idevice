import { useTranslations } from "next-intl";
import { LayoutDashboard, Layers, List, Package, BookOpen } from "lucide-react";

type Translator = ReturnType<
  typeof useTranslations<"Common.adminPanel.storeManagement.links">
>;

export function getStoreManagementNavItems(t: Translator) {
  return [
    {
      title: t("overview"),
      url: "/admin",
      icon: LayoutDashboard,
    },
    {
      title: t("categories"),
      url: "/admin/categories",
      icon: Layers,
    },
    {
      title: t("specifications"),
      url: "/admin/specifications",
      icon: List,
    },
    {
      title: t("products"),
      url: "/admin/products",
      icon: Package,
    },
    {
      title: t("option-sets"),
      url: "/admin/option-sets",
      icon: BookOpen,
    },
  ];
}
