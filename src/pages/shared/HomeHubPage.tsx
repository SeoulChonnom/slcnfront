import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import type { DeviceType } from '@/app/router/route-constants';
import { EmptyState } from '@/components/ui/EmptyState';
import { ErrorState } from '@/components/ui/ErrorState';
import { HomeDayOutRegion } from '@/domains/home/components/HomeDayOutRegion';
import { HomeRetrieval } from '@/domains/home/components/HomeRetrieval';
import { HomeScheduleRegion } from '@/domains/home/components/HomeScheduleRegion';
import { HomeSourceFailure } from '@/domains/home/components/HomeSourceFailure';
import { HomeValue } from '@/domains/home/components/HomeValue';
import { MemoryChronicleFeature } from '@/domains/home/components/MemoryChronicleFeature';
import { useHomeTimeline } from '@/domains/home/hooks/useHomeTimeline';
import { filterTravelRecords } from '@/domains/home/retrieval';
import { buildOptionalAssetImageUrl } from '@/lib/api/asset-url';
import {
  buildDeviceHousePath,
  buildDeviceTravelRegisterPath,
} from '@/lib/routing/route-builders';
import { cn } from '@/lib/utils/cn';

type HomeHubPageProps = {
  device: DeviceType;
};

const DDAY_START = new Date('2024-11-10T00:00:00+09:00');

function getDdayCount() {
  return Math.floor((Date.now() - DDAY_START.getTime()) / 86_400_000) + 1;
}

export function HomeHubPage({ device }: HomeHubPageProps) {
  const model = useHomeTimeline();
  const [query, setQuery] = useState('');
  const [selectedYear, setSelectedYear] = useState<string | null>(null);
  const travelSource = model.sources.travels;
  const scheduleSource = model.sources.schedules;
  const dayOutSource = model.sources.dayOuts;
  const newestTravel = model.travels[0] ?? null;
  const filteredTravels = useMemo(
    () => filterTravelRecords(model.travels, { year: selectedYear, query }),
    [model.travels, query, selectedYear]
  );
  const archiveTravels = useMemo(
    () => filteredTravels.filter((travel) => travel.id !== newestTravel?.id),
    [filteredTravels, newestTravel]
  );
  const isFullError = model.isError;
  const isTravelLoading = travelSource.status === 'loading';
  const isTravelReady =
    !isFullError && !isTravelLoading && !travelSource.isError;
  // Zero records: the travel region collapses to the compact empty state and
  // the regions that do have data lead the page.
  const isTravelEmpty = isTravelReady && newestTravel === null;
  const failedCount = [travelSource, scheduleSource, dayOutSource].filter(
    (source) => source.isError
  ).length;
  // Several regions failing together report once, at the top.
  const isSharedFailure = !isFullError && failedCount >= 2;

  const secondary = isFullError ? null : (
    <div
      className={cn(
        'slcn-home__secondary',
        isTravelEmpty && 'slcn-home__secondary--lead'
      )}
    >
      <HomeScheduleRegion
        device={device}
        source={scheduleSource}
        schedules={model.nearestSchedules}
        isFailureHidden={isSharedFailure}
      />
      <HomeDayOutRegion
        device={device}
        source={dayOutSource}
        isFailureHidden={isSharedFailure}
      />
    </div>
  );

  return (
    <section className={cn('slcn-home', `slcn-home--${device}`)}>
      <header className='slcn-home__intro'>
        <div>
          <h1
            className={cn(
              'slcn-home__title',
              isTravelEmpty && 'slcn-visually-hidden'
            )}
          >
            지난 여행
          </h1>
          <HomeValue prefix='만난 지' value={getDdayCount()} unit='일째' />
        </div>
      </header>

      {isFullError ? (
        <div role='alert'>
          <ErrorState
            headingLevel={2}
            title='여행 기록을 불러오지 못했어요.'
            description='잠시 후 다시 시도해 주세요.'
            onRetry={model.retry}
          />
        </div>
      ) : null}

      {isSharedFailure ? (
        <HomeSourceFailure source={{ retry: model.retry }}>
          일부 정보를 불러오지 못했어요.
        </HomeSourceFailure>
      ) : null}

      {!isFullError && isTravelLoading ? (
        <div
          className='slcn-home__loading'
          role='status'
          aria-label='여행 기록을 불러오는 중'
        >
          <span aria-hidden='true' />
          <span aria-hidden='true' />
          <span aria-hidden='true' />
        </div>
      ) : null}

      {!isFullError &&
      !isTravelLoading &&
      travelSource.isError &&
      !isSharedFailure ? (
        <HomeSourceFailure source={travelSource}>
          여행 기록을 불러오지 못했어요.
        </HomeSourceFailure>
      ) : null}

      {isTravelEmpty ? secondary : null}

      {isTravelEmpty ? (
        <EmptyState
          headingLevel={2}
          title='아직 남긴 여행이 없어요.'
          description='같이 다녀온 여행을 기록해 두면 다시 꺼내 볼 수 있어요.'
          action={{
            label: '첫 여행 기록하기',
            to: buildDeviceTravelRegisterPath(device),
          }}
        />
      ) : null}

      {isTravelReady && newestTravel ? (
        <>
          <MemoryChronicleFeature
            travel={newestTravel}
            device={device}
            coverUrl={buildOptionalAssetImageUrl(
              newestTravel.coverPhotoId,
              'home-feature'
            )}
          />
          <HomeRetrieval
            device={device}
            query={query}
            onQueryChange={setQuery}
            years={model.years}
            selectedYear={selectedYear}
            onYearChange={setSelectedYear}
            filteredCount={filteredTravels.length}
            archiveTravels={archiveTravels}
            hasArchiveFilter={Boolean(query.trim() || selectedYear)}
            onClearFilters={() => {
              setQuery('');
              setSelectedYear(null);
            }}
          />
        </>
      ) : null}

      {isTravelEmpty ? null : secondary}

      {isFullError ? (
        <Link
          className='slcn-home__house-recovery'
          to={buildDeviceHousePath(device)}
        >
          내집찾기 열기
        </Link>
      ) : null}

      <nav className='slcn-home__more' aria-label='관련 사이트'>
        <span className='slcn-home__more-label'>관련 사이트</span>
        <div className='slcn-home__more-links'>
          <a href='http://naver.me/52RjLNuT' target='_blank' rel='noreferrer'>
            Choi&apos;s Film Art
          </a>
        </div>
      </nav>
    </section>
  );
}
