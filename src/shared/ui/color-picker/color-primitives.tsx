
"use client";

import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import { PipetteIcon } from "lucide-react";
import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";
import { cn } from "@/shared/lib/utils";
import {
  clamp,
  hexToHsva,
  hsvaToHex,
  type Hsva,
} from "./lib/color-utils";

export const checkerboard = {
  backgroundImage:
    "repeating-conic-gradient(#d4d4d8 0% 25%, #ffffff 0% 50%)",
  backgroundSize: "8px 8px",
};

const HUE_GRADIENT =
  "linear-gradient(to right, #ff0000, #ffff00, #00ff00, #00ffff, #0000ff, #ff00ff, #ff0000)";

const thumbClassName =
  "pointer-events-none absolute size-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white ring-1 ring-black/20 transition-transform";

type ColorProps = {
  color: Hsva;
  onChange: (color: Hsva) => void;
  className?: string;
};

// Converts pointer position into a normalized 0-1 value.
function usePointerDrag(onMove: (x: number, y: number) => void) {
  const ref = useRef<HTMLDivElement>(null);
  const onMoveRef = useRef(onMove);
  const draggingRef = useRef(false);
  const [dragging, setDragging] = useState(false);

  // Always use the latest callback without recreating pointer logic.
  onMoveRef.current = onMove;

  const update = (event: PointerEvent<HTMLDivElement>) => {
    const rect = ref.current?.getBoundingClientRect();

    if (!rect) return;

    onMoveRef.current(
      clamp((event.clientX - rect.left) / rect.width),
      clamp((event.clientY - rect.top) / rect.height),
    );
  };

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    event.currentTarget.setPointerCapture(event.pointerId);

    draggingRef.current = true;
    setDragging(true);

    update(event);
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (draggingRef.current) update(event);
  };

  const stopDragging = () => {
    draggingRef.current = false;
    setDragging(false);
  };

  return {
    ref,
    dragging,
    handlers: {
      onPointerDown: handlePointerDown,
      onPointerMove: handlePointerMove,
      onPointerUp: stopDragging,
      onPointerCancel: stopDragging,
      onLostPointerCapture: stopDragging,
    },
  };
}

// Saturation (X) and brightness (Y) selection area.
export function ColorArea({
  color,
  onChange,
  className,
}: ColorProps) {
  const { ref, dragging, handlers } = usePointerDrag((x, y) =>
    onChange({
      ...color,
      s: x * 100,
      v: (1 - y) * 100,
    }),
  );

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const step = event.shiftKey ? 10 : 1;

    const moves: Record<string, Partial<Hsva>> = {
      ArrowLeft: { s: clamp(color.s - step, 0, 100) },
      ArrowRight: { s: clamp(color.s + step, 0, 100) },
      ArrowUp: { v: clamp(color.v + step, 0, 100) },
      ArrowDown: { v: clamp(color.v - step, 0, 100) },
    };

    const move = moves[event.key];

    if (!move) return;

    event.preventDefault();
    onChange({ ...color, ...move });
  };

  return (
    <div
      ref={ref}
      role="group"
      aria-label="Color saturation and brightness"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      {...handlers}
      className={cn(
        "relative h-40 w-full cursor-crosshair touch-none rounded-lg outline-none",
        "focus-visible:ring-ring/50 focus-visible:ring-3",
        className,
      )}
      style={{
        backgroundImage: `
          linear-gradient(to top, #000000, transparent),
          linear-gradient(to right, #ffffff, hsl(${color.h}, 100%, 50%))
        `,
      }}
    >
      <span
        className={cn(thumbClassName, dragging && "scale-125")}
        style={{
          left: `${color.s}%`,
          top: `${100 - color.v}%`,
          backgroundColor: hsvaToHex(color),
        }}
      />
    </div>
  );
}

// Hue selection slider.
export function ColorSlider({
  color,
  onChange,
  className,
}: ColorProps) {
  const value = color.h / 360;

  const { ref, dragging, handlers } = usePointerDrag((x) =>
    onChange({ ...color, h: x * 360 }),
  );

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const step = (event.shiftKey ? 10 : 1) / 100;

    const deltas: Record<string, number> = {
      ArrowLeft: -step,
      ArrowDown: -step,
      ArrowRight: step,
      ArrowUp: step,
      Home: -1,
      End: 1,
    };

    const delta = deltas[event.key];

    if (delta === undefined) return;

    event.preventDefault();

    onChange({
      ...color,
      h: clamp(value + delta) * 360,
    });
  };

  return (
    <div
      ref={ref}
      role="slider"
      tabIndex={0}
      aria-label="Hue"
      aria-valuemin={0}
      aria-valuemax={360}
      aria-valuenow={Math.round(color.h)}
      aria-valuetext={`${Math.round(color.h)} degrees`}
      onKeyDown={handleKeyDown}
      {...handlers}
      className={cn(
        "relative h-3 w-full cursor-pointer touch-none rounded-full outline-none",
        "focus-visible:ring-ring/50 focus-visible:ring-3",
        className,
      )}
      style={{ backgroundImage: HUE_GRADIENT }}
    >
      <span
        className={cn(thumbClassName, "top-1/2", dragging && "scale-125")}
        style={{
          left: `${value * 100}%`,
          backgroundColor: `hsl(${color.h}, 100%, 50%)`,
        }}
      />
    </div>
  );
}

type ColorTextInputProps = {
  value?: string;
  onChange: (value: string | undefined) => void;
  ariaLabel?: string;
  id?: string;
  className?: string;
};

// HEX input with support for an empty value.
export function ColorTextInput({
  value,
  onChange,
  ariaLabel = "HEX color",
  id,
  className,
}: ColorTextInputProps) {
  const [draft, setDraft] = useState<string | null>(null);

  const invalid =
    draft !== null &&
    draft !== "" &&
    hexToHsva(draft) === null;

  return (
    <Input
      id={id}
      value={draft ?? value ?? ""}
      placeholder="#RRGGBB"
      aria-label={ariaLabel}
      aria-invalid={invalid}
      spellCheck={false}
      onFocus={() => setDraft(value ?? "")}
      onChange={(event) => {
        const nextValue = event.target.value.trim();

        setDraft(event.target.value);

        if (!nextValue) {
          onChange(undefined);
          return;
        }

        const parsed = hexToHsva(nextValue);

        if (parsed) {
          onChange(hsvaToHex(parsed));
        }
      }}
      onBlur={() => setDraft(null)}
      onKeyDown={(event) => {
        if (event.key === "Enter") {
          event.currentTarget.blur();
        }
      }}
      className={cn("font-mono uppercase", className)}
    />
  );
}

type EyeDropperResult = {
  sRGBHex: string;
};

type EyeDropperApi = {
  open: () => Promise<EyeDropperResult>;
};

type EyeDropperWindow = Window & {
  EyeDropper?: new () => EyeDropperApi;
};

export function EyeDropperButton({
  onPick,
  className,
}: {
  onPick: (color: Hsva) => void;
  className?: string;
}) {
  const [supported, setSupported] = useState(false);

  useEffect(() => {
    setSupported("EyeDropper" in window);
  }, []);

  if (!supported) return null;

  const pick = async () => {
    const EyeDropper = (window as EyeDropperWindow).EyeDropper;

    if (!EyeDropper) return;

    try {
      const result = await new EyeDropper().open();
      const parsed = hexToHsva(result.sRGBHex);

      if (parsed) onPick(parsed);
    } catch {
      // The user cancelled the selection.
    }
  };

  return (
    <Button
      type="button"
      variant="outline"
      size="icon"
      onClick={pick}
      aria-label="Pick a color from the screen"
      className={cn("shrink-0 cursor-pointer", className)}
    >
      <PipetteIcon />
    </Button>
  );
}
