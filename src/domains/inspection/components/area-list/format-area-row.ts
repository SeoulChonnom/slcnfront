import type {
  InspectionArea,
  MatchedProperty,
  PlannedVisit,
  ViewedPropertyBrief,
} from '@/domains/inspection/types';

// "2026-09-17T14:00" — parsed from the y/m/d components directly (never
// through `new Date(iso)`) so the browser's local zone can't shift the
// calendar date, matching the approach in utils/inspection-format.ts.
const VISITED_AT_DATE_PATTERN = /^(\d{4})-(\d{2})-(\d{2})/;

/**
 * "다음 임장 10.12" — 예정일이 오늘이거나 이후. "미완료 임장 10.05" — 예정일이
 * 지났는데 아직 완료하지 않은 계획. 날짜만 로컬 시간 기준으로 비교한다(`visitedAt`은
 * 시간대 없는 로컬 문자열이라 `new Date(iso)`를 거치지 않는다).
 */
export function formatPlannedVisit(
  plannedVisit: PlannedVisit,
  today: Date
): string {
  const match = VISITED_AT_DATE_PATTERN.exec(plannedVisit.visitedAt);
  if (!match) return '';

  const [, year, month, day] = match;
  const plannedKey = Number(year) * 10000 + Number(month) * 100 + Number(day);
  const todayKey =
    today.getFullYear() * 10000 +
    (today.getMonth() + 1) * 100 +
    today.getDate();

  return `${plannedKey >= todayKey ? '다음 임장' : '미완료 임장'} ${month}.${day}`;
}

/** 지역 행의 계획 표시. 계획이 2건 이상이면 "다음 임장 10.12 외 1건". */
export function formatPlannedVisitMetaline(
  area: InspectionArea,
  today: Date
): string | null {
  if (!area.plannedVisit) return null;

  const label = formatPlannedVisit(area.plannedVisit, today);
  if (!label) return null;

  const extra = area.incompleteSummary.plannedVisitCount - 1;
  return extra > 0 ? `${label} 외 ${extra}건` : label;
}

export type AreaTopPropertyView = {
  complexName: string;
  name: string | null;
  interestLevel: number | null;
};

/**
 * fe_implementation_decisions.md §3-⑤: when `keyword` hits a property, that
 * area row's `matchedProperty` takes the "최고 관심 매물" slot instead of
 * `topProperty`. `null` falls through to `topProperty`.
 */
export function pickTopPropertyView(
  area: InspectionArea
): AreaTopPropertyView | null {
  const source: MatchedProperty | ViewedPropertyBrief | null =
    area.matchedProperty ?? area.topProperty;

  if (!source) return null;

  return {
    complexName: source.complexName,
    name: source.name,
    interestLevel: source.interestLevel,
  };
}
