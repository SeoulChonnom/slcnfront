import {
  type KeyboardEvent,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { formatVisitedAtWeekdayShort } from '@/domains/inspection/components/area-detail/visit-datetime';
import { RevisitIntentMark } from '@/domains/inspection/components/RevisitIntentMark';
import { useInspectionVisitList } from '@/domains/inspection/hooks/inspection-queries';
import type {
  InspectionStatus,
  RevisitIntent,
} from '@/domains/inspection/types';
import {
  formatVisitedAtDate,
  formatVisitedAtTime,
} from '@/domains/inspection/utils/inspection-format';
import { getVisitPhase } from '@/domains/inspection/utils/visit-phase';
import { cn } from '@/lib/utils/cn';

/**
 * The rail only needs the handful of fields both `InspectionVisitSummary`
 * (initial page, from area detail) and `InspectionVisitListItem` (extra pages
 * via `useInspectionVisitList`, §3-④) share — this is what lets the two
 * sources concatenate into one list without a branch at render time.
 */
export type RailVisit = {
  visitId: string;
  visitedAt: string;
  revisitIntent: RevisitIntent | null;
  status: InspectionStatus;
  completedAt: string | null;
  propertyCount: number | null;
};

type VisitRailProps = {
  areaId: string;
  visits: RailVisit[];
  totalVisitCount: number;
  hasMoreVisits: boolean;
  visitPageSize: number;
  selectedVisitId: string;
  onSelect: (visitId: string) => void;
};

type RailLabel = { text: string; planned: boolean };

/**
 * Planned visits (never completed) get no ordinal — just "계획". Visits that
 * were completed at least once are numbered among themselves, counting down
 * from `totalVisitCount` (the backend counts only those) in newest-first order,
 * so extra pages loaded later continue the sequence correctly.
 */
function buildRailLabels(
  visits: RailVisit[],
  totalVisitCount: number,
  hasMoreVisits: boolean
): RailLabel[] {
  const isPlanned = visits.map((visit) => getVisitPhase(visit) === 'PLANNED');
  const lastNumberedIndex = isPlanned.lastIndexOf(false);
  const allLoaded = !hasMoreVisits;
  // `totalVisitCount` is the API's count and can lag behind the visits listed
  // here (a visit being rewritten is in the list but not the count), which
  // used to label the newest one "0차". Never number below what is on screen.
  const numberedLoaded = isPlanned.filter((planned) => !planned).length;
  const total = Math.max(totalVisitCount, numberedLoaded);
  let numberedBefore = 0;

  return visits.map((_, index) => {
    if (isPlanned[index]) {
      return { text: '계획', planned: true };
    }
    const ordinal = total - numberedBefore;
    const isLatest = numberedBefore === 0;
    numberedBefore += 1;

    let suffix: string | null = null;
    if (isLatest) {
      suffix = '가장 최근';
    } else if (total > 1 && index === lastNumberedIndex && allLoaded) {
      suffix = '처음';
    }
    return {
      text: `${ordinal}차${suffix ? ` · ${suffix}` : ''}`,
      planned: false,
    };
  });
}

/** "매물 5건" — omitted when unknown or zero (DESIGN.md §8.16). */
function formatPropertyCountLabel(propertyCount: number | null): string {
  return propertyCount ? `매물 ${propertyCount}건` : '';
}

/**
 * §3-④ "이어받기": fetching the next page is its own tiny component so the
 * `useInspectionVisitList` request only fires once someone actually asks for
 * more — mounting a hook always fetches, so this stays unmounted until then.
 */
function VisitRailLoadMore({
  areaId,
  page,
  size,
  onLoaded,
}: {
  areaId: string;
  page: number;
  size: number;
  onLoaded: (items: RailVisit[], hasNext: boolean) => void;
}) {
  const query = useInspectionVisitList({ areaId, page, size });
  const data = query.data;

  useEffect(() => {
    if (!data) {
      return;
    }

    onLoaded(
      data.items.map((item) => ({
        visitId: item.visitId,
        visitedAt: item.visitedAt,
        revisitIntent: item.revisitIntent,
        status: item.status,
        completedAt: item.completedAt,
        propertyCount: item.propertyCount,
      })),
      data.hasNext
    );
  }, [data, onLoaded]);

  return (
    <div
      className='slcn-inspection-area-detail-rail__load-more-status'
      aria-live='polite'
    >
      {query.isPending ? '이전 회차를 불러오는 중…' : null}
      {query.isError ? '이전 회차를 불러오지 못했어요.' : null}
    </div>
  );
}

export function VisitRail({
  areaId,
  visits,
  totalVisitCount,
  hasMoreVisits,
  visitPageSize,
  selectedVisitId,
  onSelect,
}: VisitRailProps) {
  const [extraPages, setExtraPages] = useState<RailVisit[]>([]);
  const [nextPageToLoad, setNextPageToLoad] = useState<number | null>(null);
  const [canLoadMore, setCanLoadMore] = useState(hasMoreVisits);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const allVisits = useMemo(
    () => [...visits, ...extraPages],
    [visits, extraPages]
  );

  const labels = useMemo(
    () => buildRailLabels(allVisits, totalVisitCount, canLoadMore),
    [allVisits, totalVisitCount, canLoadMore]
  );

  const selectedIndex = allVisits.findIndex(
    (visit) => visit.visitId === selectedVisitId
  );

  const handleLoadMoreClick = useCallback(() => {
    // First page beyond the initial one already embedded in the area-detail
    // response is page 2 — page 1 is what `visits` already holds.
    setNextPageToLoad((current) => current ?? 2);
  }, []);

  const handleLoaded = useCallback((items: RailVisit[], hasNext: boolean) => {
    setExtraPages((current) => [...current, ...items]);
    setCanLoadMore(hasNext);
    setNextPageToLoad(null);
  }, []);

  const handleKeyDown = useCallback(
    (event: KeyboardEvent<HTMLDivElement>) => {
      const lastIndex = allVisits.length - 1;
      let nextIndex: number | null = null;

      switch (event.key) {
        case 'ArrowRight':
          nextIndex = selectedIndex >= lastIndex ? 0 : selectedIndex + 1;
          break;
        case 'ArrowLeft':
          nextIndex = selectedIndex <= 0 ? lastIndex : selectedIndex - 1;
          break;
        case 'Home':
          nextIndex = 0;
          break;
        case 'End':
          nextIndex = lastIndex;
          break;
        default:
          return;
      }

      if (nextIndex === null || !allVisits[nextIndex]) {
        return;
      }

      event.preventDefault();
      const nextVisit = allVisits[nextIndex];
      onSelect(nextVisit.visitId);
      tabRefs.current[nextIndex]?.focus();
    },
    [allVisits, onSelect, selectedIndex]
  );

  return (
    <div className='slcn-inspection-area-detail-rail-wrap'>
      <div
        className='slcn-inspection-area-detail-rail'
        role='tablist'
        aria-label='임장 회차'
        onKeyDown={handleKeyDown}
      >
        {allVisits.map((visit, index) => {
          const isSelected = visit.visitId === selectedVisitId;
          return (
            <button
              key={visit.visitId}
              ref={(element) => {
                tabRefs.current[index] = element;
              }}
              type='button'
              role='tab'
              id={`inspection-visit-tab-${visit.visitId}`}
              aria-selected={isSelected}
              aria-controls='inspection-visit-panel'
              tabIndex={isSelected ? 0 : -1}
              className={cn(
                'slcn-inspection-area-detail-rail__item',
                isSelected && 'slcn-inspection-area-detail-rail__item--selected'
              )}
              onClick={() => onSelect(visit.visitId)}
            >
              <span className='slcn-inspection-area-detail-rail__ord'>
                {labels[index].text}
              </span>
              <span className='slcn-inspection-area-detail-rail__date'>
                {formatVisitedAtDate(visit.visitedAt)}
              </span>
              <span className='slcn-inspection-area-detail-rail__sub'>
                {[
                  `${formatVisitedAtWeekdayShort(visit.visitedAt)} ${formatVisitedAtTime(visit.visitedAt)}`.trim(),
                  formatPropertyCountLabel(visit.propertyCount),
                ]
                  .filter(Boolean)
                  .join(' · ')}
              </span>
              <RevisitIntentMark intent={visit.revisitIntent} />
            </button>
          );
        })}

        {canLoadMore ? (
          <button
            type='button'
            className='slcn-inspection-area-detail-rail__more'
            onClick={handleLoadMoreClick}
            disabled={nextPageToLoad !== null}
          >
            이전 회차 더 보기
          </button>
        ) : null}
      </div>

      {nextPageToLoad !== null ? (
        <VisitRailLoadMore
          areaId={areaId}
          page={nextPageToLoad}
          size={visitPageSize}
          onLoaded={handleLoaded}
        />
      ) : null}
    </div>
  );
}
