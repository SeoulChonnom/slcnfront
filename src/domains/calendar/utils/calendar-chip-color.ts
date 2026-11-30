const INK_HEX = '#1b1b1b';
const ON_DARK_HEX = '#ffffff';

export const MIN_TEXT_CONTRAST = 4.5;

type Rgb = readonly [number, number, number];

/** Parses #rgb / #rrggbb. Returns null for anything else (named, rgb(), var()). */
export function parseHexColor(value: string): Rgb | null {
  const match = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(value.trim());

  if (!match) {
    return null;
  }

  const hex =
    match[1].length === 3
      ? [...match[1]].map((char) => char + char).join('')
      : match[1];

  return [
    Number.parseInt(hex.slice(0, 2), 16),
    Number.parseInt(hex.slice(2, 4), 16),
    Number.parseInt(hex.slice(4, 6), 16),
  ];
}

function toLinear(channel: number) {
  const value = channel / 255;

  return value <= 0.03928 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
}

/** WCAG 2.x relative luminance. */
function getRelativeLuminance([r, g, b]: Rgb) {
  return 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);
}

/** WCAG 2.x contrast ratio between two hex colours, or null if unparsable. */
export function getContrastRatio(foreground: string, background: string) {
  const fg = parseHexColor(foreground);
  const bg = parseHexColor(background);

  if (!fg || !bg) {
    return null;
  }

  const a = getRelativeLuminance(fg);
  const b = getRelativeLuminance(bg);

  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
}

/**
 * Text colour for a selected calendar chip: the ink or the white on-dark
 * colour, whichever reads better on the calendar's own background. When the
 * background is not a hex colour, or neither reaches 4.5:1, the calendar's own
 * text colour (or undefined) is returned unchanged.
 */
export function getChipTextColor(
  backgroundColor: string,
  fallback?: string
): string | undefined {
  const ink = getContrastRatio(INK_HEX, backgroundColor);
  const onDark = getContrastRatio(ON_DARK_HEX, backgroundColor);

  if (ink === null || onDark === null) {
    return fallback || undefined;
  }

  const [best, bestRatio] =
    ink >= onDark
      ? ([INK_HEX, ink] as const)
      : ([ON_DARK_HEX, onDark] as const);

  return bestRatio >= MIN_TEXT_CONTRAST ? best : fallback || undefined;
}
