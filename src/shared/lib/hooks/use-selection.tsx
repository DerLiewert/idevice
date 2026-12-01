"use client";
import { useState } from "react";

export function useSelection<T extends { id: number }>(items: T[]) {
  const [checkedItems, setCheckedItems] = useState<Set<number>>(new Set());

  const removeChecked = (ids: number[]) =>
    setCheckedItems((prev) => {
      const next = new Set(prev);
      ids.forEach((id) => next.delete(id));
      return next;
    });

  const toggleChecked = (checked: boolean, id: number) =>
    checked
      ? setCheckedItems((prev) => new Set(prev).add(id))
      : removeChecked([id]);

  const toggleCheckedAll = (checked: boolean) =>
    setCheckedItems((prev) => {
      const next = new Set(prev);
      items.forEach(({ id }) => (checked ? next.add(id) : next.delete(id)));
      return next;
    });

  const visibleChecked = items.filter(({ id }) => checkedItems.has(id));

  return {
    checkedItems,
    visibleChecked,
    toggleChecked,
    toggleCheckedAll,
    removeChecked,
  };
}
