"use client";

import { useEffect, useState } from "react";
import { XIcon } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/shared/ui/popover";
import { Button } from "@/shared/ui/button";
import {
  ColorArea,
  ColorSlider,
  ColorTextInput,
  EyeDropperButton,
  checkerboard,
} from "@/shared/ui/color-picker/color-primitives";
import {
  hexToHsva,
  hsvaToHex,
  type Hsva,
} from "@/shared/ui/color-picker/lib/color-utils";
import { cn } from "@/shared/lib/utils";

type ColorPickerProps = {
  value?: string;
  onChange: (value: string | undefined) => void;
  className?: string;
};

const DEFAULT_COLOR = "#FFFFFF";

const getColor = (value?: string): Hsva =>
  hexToHsva(value ?? "") ?? hexToHsva(DEFAULT_COLOR)!;

export function ColorPicker({ value, onChange, className }: ColorPickerProps) {
  const [color, setColor] = useState<Hsva>(() => getColor(value));

  // Synchronize internal state with external value.
  useEffect(() => {
    const nextColor = getColor(value);
    const nextHex = value ? hsvaToHex(nextColor) : undefined;

    setColor((current) => {
      const currentHex = hsvaToHex(current);

      if (currentHex === nextHex) return current;

      return nextColor;
    });
  }, [value]);

  const handleChange = (nextColor: Hsva) => {
    setColor(nextColor);
    onChange(hsvaToHex(nextColor));
  };

  const handleClear = () => {
    setColor(getColor());
    onChange(undefined);
  };

  const hasColor = Boolean(value && hexToHsva(value));

  return (
    <div
      className={cn(
        "border-input focus-within:border-ring focus-within:ring-ring/50",
        "dark:bg-input/30 flex max-w-xs items-center rounded-lg border",
        "focus-within:ring-3",
        className,
      )}
    >
      <Popover>
        <PopoverTrigger
          aria-label={
            hasColor
              ? `Open color picker, current color ${value}`
              : "Open color picker, no color selected"
          }
          className={cn(
            "relative m-1 size-6 shrink-0 cursor-pointer overflow-hidden rounded-md",
            "transition-transform outline-none hover:scale-110",
            "focus-visible:ring-ring/50 focus-visible:ring-3",
            "motion-reduce:transition-none",
          )}
          style={checkerboard}
        >
          {hasColor && (
            <span
              className="absolute inset-0 rounded-[inherit] ring-1 ring-black/10 ring-inset"
              style={{ backgroundColor: value }}
            />
          )}
        </PopoverTrigger>

        <PopoverContent align="start" className="flex w-72 flex-col gap-3">
          {/* Selected color and HEX input */}
          <div className="flex items-center gap-2">
            <div
              className="relative size-9 shrink-0 overflow-hidden rounded-md"
              style={checkerboard}
            >
              {hasColor && (
                <span
                  className="absolute inset-0 rounded-[inherit] ring-1 ring-black/10 ring-inset"
                  style={{ backgroundColor: value }}
                />
              )}
            </div>

            <ColorTextInput
              value={value}
              onChange={(nextValue) => {
                if (!nextValue) {
                  handleClear();
                  return;
                }

                const parsed = hexToHsva(nextValue);

                if (parsed) handleChange(parsed);
              }}
              className="h-9 min-w-0 flex-1"
            />

            {hasColor && (
              <Button
                type="button"
                variant="ghost"
                size="icon"
                aria-label="Clear color"
                onClick={handleClear}
                className="size-9 shrink-0"
              >
                <XIcon />
              </Button>
            )}
          </div>

          {/* Saturation and brightness */}
          <ColorArea color={color} onChange={handleChange} />

          {/* Hue */}
          <div className="flex items-center gap-3">
            <EyeDropperButton onPick={handleChange} />

            <ColorSlider color={color} onChange={handleChange} />
          </div>
        </PopoverContent>
      </Popover>

      <ColorTextInput
        value={value}
        onChange={(nextValue) => {
          if (!nextValue) {
            handleClear();
            return;
          }

          const parsed = hexToHsva(nextValue);

          if (parsed) handleChange(parsed);
        }}
        className="h-8 min-w-0 flex-1 border-0 bg-transparent px-1.5 focus-visible:ring-0 dark:bg-transparent"
      />
    </div>
  );
}
