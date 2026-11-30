import { Link } from 'react-router-dom';
import type { DeviceType } from '@/app/router/route-constants';
import { LinkButton } from '@/components/ui/Button';
import { EmptyNote } from '@/components/ui/EmptyState';
import { getScheduleKey, type ScheduleEvent } from '@/domains/calendar/types';
import { HomeSourceFailure } from '@/domains/home/components/HomeSourceFailure';
import type { HomeSourceState } from '@/domains/home/types';
import { formatScheduleTime } from '@/domains/home/utils/home-dates';
import { buildDeviceCalendarMonthPath } from '@/lib/routing/route-builders';

type HomeScheduleRegionProps = {
  device: DeviceType;
  source: HomeSourceState<ScheduleEvent>;
  schedules: ScheduleEvent[];
  /** Another region already reports the shared failure. */
  isFailureHidden: boolean;
};

function ScheduleLink({
  device,
  schedule,
}: {
  device: DeviceType;
  schedule: ScheduleEvent;
}) {
  const time = formatScheduleTime(schedule.start, schedule.allDay);

  return (
    <Link
      to={buildDeviceCalendarMonthPath(device)}
      className='slcn-home__schedule-link'
      aria-label={`${schedule.title} 일정 보기`}
    >
      <time className='slcn-home__schedule-time' dateTime={schedule.start}>
        {time ?? '일정'}
      </time>
      <span className='slcn-home__schedule-copy'>
        <strong>{schedule.title}</strong>
        {schedule.location ? <span>{schedule.location}</span> : null}
      </span>
    </Link>
  );
}

function ScheduleBody({
  device,
  source,
  schedules,
}: Omit<HomeScheduleRegionProps, 'isFailureHidden'>) {
  if (source.status === 'loading') {
    return (
      <p className='slcn-home__secondary-empty' role='status'>
        일정을 불러오는 중
      </p>
    );
  }
  if (source.isError) {
    return (
      <HomeSourceFailure source={source}>
        일정 정보를 불러오지 못했어요.
      </HomeSourceFailure>
    );
  }
  if (schedules.length === 0) {
    return (
      <div className='slcn-home__region-empty'>
        <EmptyNote>아직 예정된 일정이 없어요.</EmptyNote>
        <LinkButton
          to={buildDeviceCalendarMonthPath(device)}
          variant='secondary'
        >
          달력에서 계획하기
        </LinkButton>
      </div>
    );
  }
  return (
    <ol className='slcn-home__schedule-list'>
      {schedules.map((schedule) => (
        <li key={getScheduleKey(schedule)}>
          <ScheduleLink device={device} schedule={schedule} />
        </li>
      ))}
    </ol>
  );
}

export function HomeScheduleRegion({
  isFailureHidden,
  ...body
}: HomeScheduleRegionProps) {
  if (isFailureHidden && body.source.isError) return null;
  // With nothing scheduled the empty state's own action is the only way into
  // the calendar, so the heading link appears only when there is a list.
  const hasList =
    body.source.status === 'ready' &&
    !body.source.isError &&
    body.schedules.length > 0;

  return (
    <section
      className='slcn-home__schedule'
      aria-labelledby='home-next-schedule'
    >
      <div className='slcn-home__secondary-heading'>
        <h2 id='home-next-schedule'>다음 일정</h2>
        {hasList ? (
          <Link to={buildDeviceCalendarMonthPath(body.device)}>달력 보기</Link>
        ) : null}
      </div>
      <ScheduleBody {...body} />
    </section>
  );
}
