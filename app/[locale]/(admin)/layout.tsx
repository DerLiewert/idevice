import {
  SidebarInset,
  SidebarProvider,
} from "@/shared/ui/sidebar";

import { AdminSidebar } from "@/widgets/admin-sidebar";

export default function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (

    <SidebarProvider>
      <AdminSidebar />

      <SidebarInset>
        <main className="min-w-0 flex-1">
          {children}
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
