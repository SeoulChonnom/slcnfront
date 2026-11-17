import { Link } from 'react-router-dom';
import type { DeviceType } from '@/app/router/route-constants';
import { HomeSourceFailure } from '@/domains/home/components/HomeSourceFailure';
import { HomeValue } from '@/domains/home/components/HomeValue';
import type { HomeSourceState } from '@/domains/home/types';
import type { TripListItem } from '@/domains/trip/types';
import { buildDeviceTripListPath } from '@/lib/routing/route-builders';

type HomeDayOutRegionProps = {
  device: DeviceType;
  source: HomeSourceState<TripListItem>;
  /** Another region already reports the shared failure. */
  isFailureHidden: boolean;
};

function DayOutBody({ source }: Pick<HomeDayOutRegionProps, 'source'>) {
  if (source.status === 'loading') {
    return (
      <p className='slcn-home__secondary-empty' role='status'>
        나들이 기록을 불러오는 중
      </p>
    );
  }
  if (source.isError) {
    return (
      <HomeSourceFailure source={source}>
        나들이 기록을 불러오지 못했어요.
      </HomeSourceFailure>
    );
  }
  return (
    <HomeValue prefix='남긴 나들이' value={source.data.length} unit='개' />
  );
}

/**
 * Shown only while it carries a value: with zero outings the region would
 * exist just to link to a destination the global navigation already carries.
 */
export function HomeDayOutRegion({
  device,
  source,
  isFailureHidden,
}: HomeDayOutRegionProps) {
  const isReady = source.status === 'ready' && !source.isError;
  if (isReady && source.data.length === 0) return null;
  if (isFailureHidden && source.isError) return null;

  return (
    <section className='slcn-home__day-outs' aria-labelledby='home-day-outs'>
      <div className='slcn-home__secondary-heading'>
        <h2 id='home-day-outs'>나들이</h2>
        {isReady ? (
          <Link to={buildDeviceTripListPath(device)}>나들이 열기</Link>
        ) : null}
      </div>
      <DayOutBody source={source} />
    </section>
  );
}
