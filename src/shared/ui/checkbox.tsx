"use client";

import { Checkbox as CheckboxPrimitive } from "@base-ui/react/checkbox";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../lib/utils";

const checkboxVariants = cva("", {
  variants: {
    variant: {
      default: [
        "data-checked:border-primary",
        "aria-invalid:aria-checked:border-primary",
        "[&_[data-slot=checkbox-indicator]]:data-checked:bg-primary",
        "group-has-focus-visible/field-label:data-checked:border-primary",
      ],
      white: [
        "data-checked:border-white",
        "aria-invalid:aria-checked:border-white",
        "[&_[data-slot=checkbox-indicator]]:data-checked:bg-white",
        "group-has-focus-visible/field-label:data-checked:border-white",
      ],
    },
  },
  defaultVariants: {
    variant: "default",
  },
});

type CheckboxProps = CheckboxPrimitive.Root.Props &
  VariantProps<typeof checkboxVariants>;

function Checkbox({
  className,
  variant,
  ...props
}: CheckboxProps) {
  return (
    <CheckboxPrimitive.Root
      data-slot="checkbox"
      className={cn(
        // Layout
        "relative flex size-4 shrink-0 items-center justify-center",

        // Appearance
        "border-input rounded-[4px] border",

        // States
        "aria-invalid:border-destructive",
        "dark:bg-input/30 dark:aria-invalid:border-destructive/50",

        // Focus
        "focus-visible:ring-ring/50 outline-none focus-visible:ring-3",
        "group-has-focus-visible/field-label:not-data-checked:border-input",
        "group-has-focus-visible/field-label:ring-0",

        // Disabled
        "disabled:cursor-not-allowed disabled:opacity-50",
        "group-has-disabled/field:opacity-50",

        // Interaction
        "cursor-pointer transition-colors",

        // Hit area
        "after:absolute after:-inset-x-3 after:-inset-y-2",

        // Invalid state
        "aria-invalid:ring-destructive/20 aria-invalid:ring-3",
        "dark:aria-invalid:ring-destructive/40",

        checkboxVariants({ variant }),
        className,
      )}
      {...props}
    >
      <CheckboxPrimitive.Indicator
        data-slot="checkbox-indicator"
        className={cn(
          // Layout
          "size-2.5 place-content-center",

          // Appearance
          "rounded-xs",

          // Focus
          "transition-none",
        )}
      />
    </CheckboxPrimitive.Root>
  );
}

export { Checkbox };