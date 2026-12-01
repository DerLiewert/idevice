import { AdminHeader } from "@/widgets/admin-header";

export default function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <div className="container">
        <AdminHeader />
      </div>

      <main className="flex-auto">{children}</main>
    </>
  );
}
