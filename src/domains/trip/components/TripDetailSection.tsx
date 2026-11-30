import { useId, useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { ErrorState } from '@/components/ui/ErrorState';
import { TripMapSwitcher } from '@/domains/trip/components/TripMapSwitcher';
import { formatTripDate } from '@/domains/trip/mappers/trip-mappers';
import type { TripDetail } from '@/domains/trip/types';
import { buildOptionalAssetImageUrl } from '@/lib/api/asset-url';

type TripDetailSectionProps = {
  tripDetail: TripDetail;
};

export function TripDetailSection({ tripDetail }: TripDetailSectionProps) {
  const mapId = useId();
  const [activeMap, setActiveMap] = useState<'map1' | 'map2'>('map1');
  const [isOriginalSize, setIsOriginalSize] = useState(false);
  // The map is the point of this screen, so a failed load has to surface as an
  // error rather than a blank frame. The browser owns the request now, so the
  // only signal is the img's own error event.
  const [failedMapUrl, setFailedMapUrl] = useState<string | null>(null);
  const hasSecondMap = Boolean(tripDetail.secondMap);
  const activeMapAsset =
    activeMap === 'map1' ? tripDetail.firstMap : tripDetail.secondMap;
  const activeMapUrl = buildOptionalAssetImageUrl(activeMapAsset?.fileId);
  const isMapAvailable = activeMapUrl !== null && activeMapUrl !== failedMapUrl;
  const displayDate = formatTripDate(tripDetail.date);
  const mapLabel = hasSecondMap
    ? activeMap === 'map1'
      ? '첫 번째 지도'
      : '두 번째 지도'
    : '지도';

  return (
    <section className='slcn-trip-detail-section'>
      <header className='slcn-trip-detail-section__header'>
        <h1 className='slcn-trip-detail-section__title'>{tripDetail.name}</h1>
        <time
          className='slcn-trip-detail-section__date slcn-num'
          dateTime={displayDate.replaceAll('.', '-')}
        >
          {displayDate}
        </time>
      </header>

      <section
        className='slcn-trip-detail-section__maps'
        aria-label='나들이 경로'
      >
        {hasSecondMap || isMapAvailable ? (
          <div className='slcn-trip-detail-section__map-toolbar'>
            {hasSecondMap ? (
              <TripMapSwitcher
                activeMap={activeMap}
                onChange={(map) => {
                  if (map !== activeMap) {
                    setActiveMap(map);
                    setIsOriginalSize(false);
                  }
                }}
                button1={tripDetail.nextButtonText}
                button2={tripDetail.previousButtonText}
              />
            ) : null}
            {isMapAvailable ? (
              <Button
                variant='secondary'
                size='sm'
                aria-controls={mapId}
                onClick={() => setIsOriginalSize(!isOriginalSize)}
              >
                <svg
                  width='16'
                  height='16'
                  viewBox='0 0 24 24'
                  fill='none'
                  stroke='currentColor'
                  strokeWidth='1.8'
                  strokeLinecap='round'
                  aria-hidden='true'
                >
                  <circle cx='10' cy='10' r='6.5' />
                  <path d='m15 15 5 5M7 10h6' />
                  {isOriginalSize ? null : <path d='M10 7v6' />}
                </svg>
                {isOriginalSize ? '화면에 맞추기' : '원본 크기로 보기'}
              </Button>
            ) : null}
          </div>
        ) : null}
        {isMapAvailable ? (
          <section
            key={activeMapUrl}
            id={mapId}
            aria-label={`${mapLabel} 보기`}
            className='slcn-trip-detail-section__map-viewport'
            data-original={isOriginalSize}
            tabIndex={isOriginalSize ? 0 : undefined}
          >
            <img
              src={activeMapUrl}
              alt={`${tripDetail.name} ${mapLabel}`}
              className='slcn-trip-detail-section__map-image'
              fetchPriority='high'
              onError={() => setFailedMapUrl(activeMapUrl)}
            />
          </section>
        ) : (
          <ErrorState
            title='지도를 불러오지 못했어요.'
            description={
              activeMapUrl ? undefined : '파일 경로를 다시 확인해 주세요.'
            }
            headingLevel={2}
            onRetry={activeMapUrl ? () => setFailedMapUrl(null) : undefined}
          />
        )}
      </section>

      <Card className='slcn-trip-detail-section__drive-card' tone='pink'>
        <div>
          <h2 className='slcn-trip-detail-section__drive-title'>
            사진은 드라이브에서 보기
          </h2>
          <p className='slcn-trip-detail-section__drive-copy'>
            암호 🔒 : 입사일
          </p>
        </div>
        <Button
          onClick={() => {
            window.open(tripDetail.driveUrl, '_blank', 'noopener,noreferrer');
          }}
        >
          드라이브 링크
        </Button>
      </Card>
    </section>
  );
}
