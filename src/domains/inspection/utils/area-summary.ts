import type {
  InspectionArea,
  InspectionAreaListResult,
} from '@/domains/inspection/types';

/** One labelled figure, e.g. { label: '임장', value: '2회' }. */
export type AreaCountPart = { label: string; value: string };

type AreaCountOptions = {
  /** The list row shows planned visits as a dated line of its own, so it leaves them out here. */
  includePlanned?: boolean;
};

/**
 * Count phrases for an area, shared by the list row and the detail header so
 * the two never disagree (DESIGN.md §8.16, "Summaries agree with their
 * detail").
 *
 * `visitCount` and `totalPropertyCount` come straight from the API and appear
 * to cover completed records only — a visit that is still being written is not
 * in them. The area response also carries `incompleteSummary`, so what the
 * counts leave out is stated as "작성 중" instead of reporting that nothing
 * exists. Zero is never a headline: a zero count is simply omitted.
 */
export function buildAreaCountParts(
  area: InspectionArea,
  { includePlanned = false }: AreaCountOptions = {}
): AreaCountPart[] {
  const { draftVisitCount, plannedVisitCount, draftPropertyCount } =
    area.incompleteSummary;
  const parts: AreaCountPart[] = [];

  if (area.visitCount > 0) {
    parts.push({ label: '임장', value: `${area.visitCount}회` });
  }
  if (draftVisitCount > 0) {
    parts.push({ label: '작성 중 임장', value: `${draftVisitCount}건` });
  }
  if (includePlanned && plannedVisitCount > 0) {
    parts.push({ label: '계획', value: `${plannedVisitCount}건` });
  }
  if (area.totalPropertyCount > 0) {
    parts.push({ label: '매물', value: `${area.totalPropertyCount}건` });
  } else if (draftPropertyCount > 0) {
    parts.push({ label: '작성 중 매물', value: `${draftPropertyCount}건` });
  }

  return parts;
}

/** "임장 2회" — a part as one phrase, for plain-text summaries. */
export function formatAreaCountPart(part: AreaCountPart): string {
  return `${part.label} ${part.value}`;
}

/**
 * The list header's totals line. The warm sentence is kept while there is
 * something to count; a zero is left out rather than spoken ("0번 걸었고").
 */
export function formatAreaTotals(
  totals: InspectionAreaListResult['totals']
): string {
  const { areaCount, visitCount, propertyCount } = totals;

  if (visitCount > 0 && propertyCount > 0) {
    return `${areaCount}개 지역을 ${visitCount}번 걸었고, 매물 ${propertyCount}건을 봤습니다.`;
  }

  return [
    `${areaCount}개 지역`,
    visitCount > 0 ? `임장 ${visitCount}회` : null,
    propertyCount > 0 ? `매물 ${propertyCount}건` : null,
  ]
    .filter(Boolean)
    .join(' · ');
}
