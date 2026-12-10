"use client";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarTrigger,
  useSidebar,
} from "@/shared/ui/sidebar";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { ThemeSwitcher } from "@/features/change-theme";
import { LanguageSwitcher } from "@/features/change-locale";
import { isActiveRoute } from "./lib/isActiveRoute";
import { getStoreManagementNavItems } from "./model/get-store-management-nav-items";
import { useEffect } from "react";

export function AdminSidebar() {
  const pathname = usePathname();
  const { isMobile, setOpen, setOpenMobile } = useSidebar();

  const adminPanelTran = useTranslations("Common.adminPanel");
  const storeManagementLinksTran = useTranslations(
    "Common.adminPanel.storeManagement.links",
  );

  const storeManagementLinks = getStoreManagementNavItems(
    storeManagementLinksTran,
  );

  useEffect(() => {
    if (!isMobile) {
      setOpenMobile(false);
    } else {
      setOpen(false);
    }
  }, [isMobile]);

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader>
        <div className="flex items-center justify-between">
          <div className="min-w-0 flex-1 overflow-hidden px-2 transition-all duration-200 ease-linear group-data-[collapsible=icon]:w-0 group-data-[collapsible=icon]:flex-none group-data-[collapsible=icon]:px-0">
            <span className="text-sm font-semibold whitespace-nowrap">
              {adminPanelTran("title")}
            </span>
          </div>

          <SidebarTrigger className="shrink-0" />
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>
            {adminPanelTran("storeManagement.label")}
          </SidebarGroupLabel>

          <SidebarGroupContent>
            <SidebarMenu className="gap-y-0.5">
              {storeManagementLinks.map((item) => (
                <SidebarMenuItem key={item.url}>
                  <SidebarMenuButton
                    render={
                      <Link
                        href={item.url}
                        className={
                          isActiveRoute(pathname, item.url) ? "bg-accent" : ""
                        }
                        onClick={() => {
                          if (isMobile) {
                            setOpenMobile(false);
                          }
                        }}
                      />
                    }
                    tooltip={item.title}
                  >
                    <item.icon />
                    <span>{item.title}</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter>
        <SidebarMenu className="gap-1">
          <SidebarMenuItem>
            <ThemeSwitcher variant="sidebar" />
          </SidebarMenuItem>

          <SidebarMenuItem>
            <LanguageSwitcher variant="sidebar" />
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
