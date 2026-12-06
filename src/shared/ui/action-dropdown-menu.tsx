import { MoreHorizontalIcon } from "lucide-react";
import { Button } from "@/shared/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/shared/ui/dropdown-menu";
import { useTranslations } from "next-intl";

interface ActionDropdownMenuProps {
  onEdit: () => void;
  onDelete: () => void;
  // children?: ReactElement<Parameters<typeof DropdownMenuTrigger>[0]>;
}

export const ActionDropdownMenu = ({
  onEdit,
  onDelete,
}: ActionDropdownMenuProps) => {
  const t = useTranslations("Common");
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        className="ml-auto"
        render={
          <Button variant="ghost" size="icon" className="size-8">
            <MoreHorizontalIcon />
            <span className="sr-only">{t("actionDropdown.open")}</span>
          </Button>
        }
      />
      <DropdownMenuContent align="end" >
        <DropdownMenuItem onClick={onEdit}>
          {t("actions.edit")}
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive" onClick={onDelete}>
          {t("actions.delete")}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
