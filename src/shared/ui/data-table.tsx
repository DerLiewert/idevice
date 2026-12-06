"use client";
import { ReactNode } from "react";
import {
  Table,
  TableCaption,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
  TableHeaderRow,
} from "./table";
import { Checkbox } from "./checkbox";
import { ActionDropdownMenu } from "./action-dropdown-menu";
import { cn } from "../lib/utils";
import { Link } from "@/i18n/navigation";

const defaultIsActionsDisabled = () => false;

export type TableColumn<T> = {
  key: string;
  headContent: ReactNode;
  headClassName?: string;
  cellClassName?: string;
  cellContent: (item: T) => ReactNode;
  cellLinkTo?: (item: T) => string;
};

type DataTableProps<T extends { id: number }> = {
  className?: string;
  columns: TableColumn<T>[];
  items: T[];
  checkedItems: Set<number>;
  emptyText: ReactNode;
  onCheckedChange: (checked: boolean, id: number) => void;
  onAllCheckedChange: (checked: boolean) => void;
  onEdit: (item: T) => void;
  onDelete: (id: number) => void;
  isActionsDisabled?: (item: T) => boolean;
};

export function DataTable<T extends { id: number }>({
  className,
  columns,
  items,
  checkedItems,
  emptyText,
  onCheckedChange,
  onAllCheckedChange,
  onEdit,
  onDelete,
  isActionsDisabled = defaultIsActionsDisabled,
}: DataTableProps<T>) {
  return (
    <Table className={cn("", className)}>
      {items.length === 0 && <TableCaption>{emptyText}</TableCaption>}

      <TableHeader className="sticky top-0 z-20">
        <TableHeaderRow>
          <TableHead className="sticky left-0 z-10 w-9 max-w-9 min-w-9 bg-inherit">
            <Checkbox
              className="mx-auto"
              variant="white"
              checked={
                items.length > 0 &&
                items.every(({ id }) => checkedItems.has(id))
              }
              onCheckedChange={onAllCheckedChange}
            />
          </TableHead>

          {columns.map((col) => (
            <TableHead key={col.key} className={cn('',col.headClassName)}>
              {col.headContent}
            </TableHead>
          ))}

          <TableHead className="sticky right-0 z-10 w-14 max-w-14 bg-inherit" />
        </TableHeaderRow>
      </TableHeader>

      <TableBody>
        {items.map((item) => (
          <TableRow
            key={item.id}
            data-state={checkedItems.has(item.id) && "selected"}
          >
            <TableCell className="sticky left-0 bg-inherit">
              <Checkbox
                className="mx-auto"
                checked={checkedItems.has(item.id)}
                onCheckedChange={(v) => onCheckedChange(Boolean(v), item.id)}
              />
            </TableCell>

            {columns.map((col) => (
              <TableCell
                key={col.key}
                className={cn("overflow-hidden", col.cellClassName)}
              >
                {col.cellLinkTo ? (
                  <Link
                    href={col.cellLinkTo(item)}
                    className="text-link/75 hover:text-link focus:text-link font-medium underline transition-colors"
                  >
                    {col.cellContent(item)}
                  </Link>
                ) : (
                  col.cellContent(item)
                )}
              </TableCell>
            ))}

            <TableCell className="sticky right-0 bg-inherit">
              {!isActionsDisabled(item) && (
                <ActionDropdownMenu
                  onEdit={() => onEdit(item)}
                  onDelete={() => onDelete(item.id)}
                />
              )}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
