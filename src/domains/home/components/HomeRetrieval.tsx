import type { DeviceType } from '@/app/router/route-constants';
import { EmptyNote, EmptyState } from '@/components/ui/EmptyState';
import { SearchField } from '@/components/ui/SearchField';
import { TravelArchiveRow } from '@/domains/home/components/TravelArchiveRow';
import type { TravelListItem } from '@/domains/travel/types';
import { buildOptionalAssetImageUrl } from '@/lib/api/asset-url';
import { cn } from '@/lib/utils/cn';

type HomeRetrievalProps = {
  device: DeviceType;
  query: string;
  onQueryChange: (query: string) => void;
  years: string[];
  selectedYear: string | null;
  onYearChange: (year: string | null) => void;
  /** Records matching the filters, hero included. */
  filteredCount: number;
  /** Matching records without the hero, which the feature already shows. */
  archiveTravels: TravelListItem[];
  hasArchiveFilter: boolean;
  onClearFilters: () => void;
};

function YearTabs({
  years,
  selectedYear,
  onYearChange,
}: Pick<HomeRetrievalProps, 'years' | 'selectedYear' | 'onYearChange'>) {
  // One year (or none) leaves nothing to choose between.
  if (years.length < 2) return null;

  return (
    <nav className='slcn-home__years' aria-label='여행 연도'>
      {[null, ...years].map((year) => (
        <button
          key={year ?? 'all'}
          type='button'
          aria-pressed={selectedYear === year}
          className={cn(
            'slcn-home__year',
            selectedYear === year && 'slcn-home__year--active'
          )}
          onClick={() => onYearChange(year)}
        >
          {year === null ? '전체' : `${year}년`}
        </button>
      ))}
    </nav>
  );
}

function ArchiveBody({
  device,
  archiveTravels,
  filteredCount,
  hasArchiveFilter,
  onClearFilters,
}: Pick<
  HomeRetrievalProps,
  | 'device'
  | 'archiveTravels'
  | 'filteredCount'
  | 'hasArchiveFilter'
  | 'onClearFilters'
>) {
  if (archiveTravels.length > 0) {
    return (
      <ol className='slcn-home-archive' aria-label='여행 기록'>
        {archiveTravels.map((travel) => (
          <TravelArchiveRow
            key={travel.id}
            travel={travel}
            device={device}
            coverUrl={buildOptionalAssetImageUrl(
              travel.coverPhotoId,
              'home-thumb'
            )}
          />
        ))}
      </ol>
    );
  }
  if (!hasArchiveFilter) {
    return <EmptyNote>더 오래된 여행은 아직 없어요.</EmptyNote>;
  }
  if (filteredCount > 0) {
    return <EmptyNote>가장 최근 여행이 검색 결과예요.</EmptyNote>;
  }
  return (
    <EmptyState
      headingLevel={3}
      title='검색 결과가 없어요'
      action={{ label: '검색 조건 지우기', onClick: onClearFilters }}
      actionVariant='secondary'
    />
  );
}

/** Search, year tabs and the archive. Only rendered when records exist. */
export function HomeRetrieval(props: HomeRetrievalProps) {
  return (
    <div className='slcn-home__retrieval'>
      <div className='slcn-home__retrieval-heading'>
        <h2>여행 기록 찾기</h2>
        <SearchField
          className='slcn-home__search'
          label='여행 기록 검색'
          placeholder='제목 · 지역 · 한 줄 기록'
          value={props.query}
          onChange={props.onQueryChange}
        />
      </div>
      <YearTabs
        years={props.years}
        selectedYear={props.selectedYear}
        onYearChange={props.onYearChange}
      />
      <ArchiveBody
        device={props.device}
        archiveTravels={props.archiveTravels}
        filteredCount={props.filteredCount}
        hasArchiveFilter={props.hasArchiveFilter}
        onClearFilters={props.onClearFilters}
      />
    </div>
  );
}
