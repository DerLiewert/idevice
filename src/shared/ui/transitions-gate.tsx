"use client";
import { useEffect } from "react";

/* При смене языка с темной темой происходит мерцание элементов с transition, так как исчезает на долю секунды style="color-scheme: dark;"
В global.css для всех элементов, пока :not([data-ready]) делаем transition: none !important; */
export function TransitionsGate() {
  useEffect(() => {
    const id = requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        document.documentElement.dataset.ready = "true";
      });
    });
    return () => cancelAnimationFrame(id);
  }, []);

  return null;
}
