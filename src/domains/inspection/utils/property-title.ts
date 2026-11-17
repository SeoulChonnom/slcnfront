/**
 * The one place a property's display title is decided (DESIGN.md §8.16, "A
 * placeholder is never a title"). The unit field (`name`, 동·호수) is required
 * on the form, so people type a stand-in such as "없음" to get past it. The
 * stored value is left alone; display falls back along
 * unit → building name → complex name → area name instead.
 */

const ABSENT_STAND_INS: ReadonlySet<string> = new Set([
  '없음',
  '-',
  '미정',
  'x',
  '.',
]);

/** Last resort so a title is never empty; only reached when every link is absent. */
const UNTITLED_PROPERTY = '매물';

type PropertyTitleSource = {
  /** Unit, 동·호수. */
  name: string | null | undefined;
  /** No inspection endpoint returns a building name today; accepted for the chain. */
  buildingName?: string | null;
  complexName?: string | null;
  areaName?: string | null;
};

/** True for null/undefined, whitespace-only text and the known stand-ins. */
export function isAbsentText(value: string | null | undefined): boolean {
  const trimmed = value?.trim().toLowerCase();

  return !trimmed || ABSENT_STAND_INS.has(trimmed);
}

function firstPresent(
  ...candidates: (string | null | undefined)[]
): string | null {
  const found = candidates.find((candidate) => !isAbsentText(candidate));

  return found ? found.trim() : null;
}

/** Display title: unit → building name → complex name → area name. */
export function formatPropertyTitle(source: PropertyTitleSource): string {
  return (
    firstPresent(
      source.name,
      source.buildingName,
      source.complexName,
      source.areaName
    ) ?? UNTITLED_PROPERTY
  );
}

/** True when the title came from the unit, i.e. a unit is worth showing beside the complex. */
export function hasPropertyUnit(source: { name: string | null }): boolean {
  return !isAbsentText(source.name);
}

/**
 * "트리마제 · 101동 1203호" for lists that show both parts; just the complex
 * name when there is no usable unit, so no stand-in ever appears.
 */
export function formatPropertyLabel(source: {
  name: string | null;
  complexName: string;
}): string {
  return hasPropertyUnit(source)
    ? `${source.complexName} · ${source.name?.trim()}`
    : formatPropertyTitle(source);
}
