/**
 * Descriptive labels for the 1–5 interest scale, used only on this screen's
 * header (screen_design.md §5.3). The shared
 * `InterestStars` display component intentionally stops at the bare number
 * (screen_design.md §4.2), so this mapping lives here rather than in the
 * foundation layer's `utils/inspection-format.ts`.
 */
const INTEREST_LEVEL_LABELS: Record<number, string> = {
  1: '관심 없음',
  2: '별로',
  3: '보통',
  4: '관심 있음',
  5: '매우 관심 있음',
};

/**
 * "매우 관심 있음" — the word for a 1–5 level. The stars component already
 * shows the number, so this carries the meaning only; a star row, a number and
 * "4 / 5" are one value and are not stated three times (DESIGN.md §8.16,
 * Repetition). `null` when there is no level to describe.
 */
export function formatInterestLabel(level: number | null): string | null {
  if (level === null) {
    return null;
  }

  return INTEREST_LEVEL_LABELS[level] ?? null;
}
