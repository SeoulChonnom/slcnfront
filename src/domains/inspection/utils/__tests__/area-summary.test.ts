import { describe, expect, it } from 'vitest';
import type { InspectionArea } from '@/domains/inspection/types';
import {
  buildAreaCountParts,
  formatAreaCountPart,
  formatAreaTotals,
} from '@/domains/inspection/utils/area-summary';

const baseIncomplete = {
  unansweredRequiredCount: 0,
  unansweredRequiredQuestions: [],
  missingFields: [],
  draftPropertyCount: 0,
  visitMissingFields: [],
  draftVisitCount: 0,
  plannedVisitCount: 0,
};

function area(overrides: Partial<InspectionArea> = {}): InspectionArea {
  return {
    areaId: 'a',
    name: '성수동',
    description: null,
    visitCount: 2,
    firstVisitedAt: null,
    lastVisitedAt: null,
    totalPropertyCount: 6,
    latestVisit: null,
    plannedVisit: null,
    topProperty: null,
    incompleteSummary: baseIncomplete,
    thumbnails: [],
    totalImageCount: 0,
    matchedProperty: null,
    ...overrides,
  };
}

const phrases = (a: InspectionArea, planned = false) =>
  buildAreaCountParts(a, { includePlanned: planned }).map(formatAreaCountPart);

describe('buildAreaCountParts', () => {
  it('labels each figure', () => {
    expect(phrases(area())).toEqual(['임장 2회', '매물 6건']);
  });

  it('omits a zero instead of stating it', () => {
    expect(phrases(area({ visitCount: 0, totalPropertyCount: 0 }))).toEqual([]);
  });

  it('says what the API counts leave out', () => {
    expect(
      phrases(
        area({
          visitCount: 0,
          totalPropertyCount: 0,
          incompleteSummary: {
            ...baseIncomplete,
            draftVisitCount: 1,
            draftPropertyCount: 5,
          },
        })
      )
    ).toEqual(['작성 중 임장 1건', '작성 중 매물 5건']);
  });

  it('adds planned visits only when asked', () => {
    const planned = area({
      incompleteSummary: { ...baseIncomplete, plannedVisitCount: 2 },
    });
    expect(phrases(planned)).toEqual(['임장 2회', '매물 6건']);
    expect(phrases(planned, true)).toEqual([
      '임장 2회',
      '계획 2건',
      '매물 6건',
    ]);
  });
});

describe('formatAreaTotals', () => {
  it('keeps the sentence while there is something to count', () => {
    expect(
      formatAreaTotals({ areaCount: 6, visitCount: 10, propertyCount: 17 })
    ).toBe('6개 지역을 10번 걸었고, 매물 17건을 봤습니다.');
  });

  it('drops zeros rather than speaking them', () => {
    expect(
      formatAreaTotals({ areaCount: 2, visitCount: 0, propertyCount: 0 })
    ).toBe('2개 지역');
    expect(
      formatAreaTotals({ areaCount: 2, visitCount: 3, propertyCount: 0 })
    ).toBe('2개 지역 · 임장 3회');
  });
});
