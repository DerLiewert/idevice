
export type Hsva = {
  h: number;
  s: number;
  v: number;
};

export const clamp = (value: number, min = 0, max = 1) =>
  Math.min(max, Math.max(min, value));

export function hsvaToRgb({ h, s, v }: Hsva) {
  const saturation = s / 100;
  const brightness = v / 100;

  const k = (n: number) => (n + h / 60) % 6;

  const f = (n: number) =>
    brightness -
    brightness *
      saturation *
      Math.max(0, Math.min(k(n), 4 - k(n), 1));

  return {
    r: Math.round(f(5) * 255),
    g: Math.round(f(3) * 255),
    b: Math.round(f(1) * 255),
  };
}

export function rgbToHsva(r: number, g: number, b: number): Hsva {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;

  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const delta = max - min;

  let h = 0;

  if (delta) {
    if (max === rn) h = ((gn - bn) / delta) % 6;
    else if (max === gn) h = (bn - rn) / delta + 2;
    else h = (rn - gn) / delta + 4;
  }

  h = (h * 60 + 360) % 360;

  return {
    h,
    s: max ? (delta / max) * 100 : 0,
    v: max * 100,
  };
}

export function hsvaToHex(color: Hsva): string {
  const { r, g, b } = hsvaToRgb(color);

  const toHex = (value: number) =>
    value.toString(16).padStart(2, "0");

  return `#${toHex(r)}${toHex(g)}${toHex(b)}`.toUpperCase();
}

export function hexToHsva(input: string): Hsva | null {
  const hex = input.trim().replace(/^#/, "");

  if (!/^(?:[0-9a-f]{3}|[0-9a-f]{6})$/i.test(hex)) {
    return null;
  }

  const normalized =
    hex.length === 3
      ? hex
          .split("")
          .map((char) => char + char)
          .join("")
      : hex;

  const r = parseInt(normalized.slice(0, 2), 16);
  const g = parseInt(normalized.slice(2, 4), 16);
  const b = parseInt(normalized.slice(4, 6), 16);

  return rgbToHsva(r, g, b);
}

export const isSameColor = (a: Hsva, b: Hsva) =>
  hsvaToHex(a) === hsvaToHex(b);
