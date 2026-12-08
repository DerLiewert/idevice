import { cn } from "../lib/utils";
import { SidebarTrigger } from "./sidebar";

type AdminHeaderProps = {
  title: React.ReactNode;
  actions?: React.ReactNode;
  className?: string;
};

export const AdminHeader = ({
  title,
  actions,
  className,
}: AdminHeaderProps) => {
  return (
    <div
      className={cn(
        "border-b-border flex justify-between gap-10 border-b-2 py-4",
        className,
      )}
    >
      <div className="flex items-center gap-2">
        <SidebarTrigger className="md:hidden" />
        <h2 className="self-center text-2xl">{title}</h2>
      </div>

      {actions && <div className="flex items-center gap-2 flex-wrap">{actions}</div>}
    </div>
  );
};