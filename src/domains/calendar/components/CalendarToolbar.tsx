import type { CSSProperties } from 'react';
import { Button } from '@/components/ui/Button';
import { SegmentedControl } from '@/components/ui/SegmentedControl';
import type {
  CalendarFiltersModel,
  CalendarNavigationModel,
} from '@/domains/calendar/hooks/useCalendarSectionController';
import type { CalendarMeta } from '@/domains/calendar/types';
import { getChipTextColor } from '@/domains/calendar/utils/calendar-chip-color';
import { cn } from '@/lib/utils/cn';

type CalendarToolbarProps = {
  navigation: CalendarNavigationModel;
  filters: CalendarFiltersModel;
  onManageCalendars: () => void;
  className?: string;
};

type NavArrowProps = {
  direction: 'prev' | 'next';
  label: string;
  onClick: () => void;
};

function NavArrow({ direction, label, onClick }: NavArrowProps) {
  return (
    <Button
      variant='ghost'
      size='sm'
      className='slcn-calendar-toolbar__nav-arrow'
      onClick={onClick}
      aria-label={label}
    >
      <svg
        width='16'
        height='16'
        viewBox='0 0 24 24'
        fill='none'
        stroke='currentColor'
        strokeWidth='2.5'
        aria-hidden='true'
      >
        <path d={direction === 'prev' ? 'M15 18l-6-6 6-6' : 'M9 18l6-6-6-6'} />
      </svg>
    </Button>
  );
}

function getActiveChipStyle(calendar: CalendarMeta): CSSProperties {
  return {
    backgroundColor: calendar.backgroundColor,
    color: getChipTextColor(calendar.backgroundColor, calendar.textColor),
  };
}

/**
 * Two rows (DESIGN.md 8.11). Row one holds the title with its navigation on
 * the left and the view switch with the add action on the right; on a narrow
 * screen it wraps once. Row two is the legend: calendar chips, then "관리" as
 * a text link, never a bordered bar of its own.
 */
export function CalendarToolbar({
  navigation,
  filters,
  onManageCalendars,
  className,
}: CalendarToolbarProps) {
  const unit = navigation.activeView === 'week' ? '주' : '달';

  return (
    <div className={cn('slcn-calendar-toolbar', className)}>
      <div className='slcn-calendar-toolbar__main'>
        <div className='slcn-calendar-toolbar__heading'>
          <h1 className='slcn-calendar-toolbar__title'>{navigation.label}</h1>
          <div className='slcn-calendar-toolbar__nav'>
            <NavArrow
              direction='prev'
              label={`이전 ${unit}`}
              onClick={navigation.onPrev}
            />
            <Button variant='secondary' size='sm' onClick={navigation.onToday}>
              오늘
            </Button>
            <NavArrow
              direction='next'
              label={`다음 ${unit}`}
              onClick={navigation.onNext}
            />
          </div>
        </div>
        <div className='slcn-calendar-toolbar__actions'>
          <SegmentedControl
            className='slcn-calendar-toolbar__view-toggle'
            value={navigation.activeView}
            options={[
              { label: '월', value: 'month' },
              { label: '주', value: 'week' },
            ]}
            onChange={(value) =>
              navigation.onViewChange(value as typeof navigation.activeView)
            }
          />
          <Button
            variant='primary'
            size='sm'
            disabled={filters.createDisabled}
            onClick={filters.onCreate}
          >
            <svg
              width='14'
              height='14'
              viewBox='0 0 24 24'
              fill='none'
              stroke='currentColor'
              strokeWidth='2.5'
              aria-hidden='true'
            >
              <path d='M12 5v14M5 12h14' />
            </svg>
            일정 추가
          </Button>
        </div>
      </div>
      <div className='slcn-calendar-toolbar__legend-row'>
        <fieldset
          className='slcn-calendar-toolbar__legend'
          aria-label='캘린더 필터'
        >
          {filters.calendars.map((calendar) => {
            const active = filters.visibleCalendarIds.includes(calendar.id);

            return (
              <button
                key={calendar.id}
                type='button'
                className='slcn-calendar-toolbar__chip'
                data-active={active}
                aria-pressed={active}
                style={active ? getActiveChipStyle(calendar) : undefined}
                onClick={() => filters.onToggleCalendar(calendar.id)}
              >
                <span
                  className='slcn-calendar-toolbar__chip-dot'
                  style={{ backgroundColor: calendar.backgroundColor }}
                  aria-hidden='true'
                />
                <span>{calendar.name}</span>
              </button>
            );
          })}
        </fieldset>
        <button
          type='button'
          className='slcn-calendar-toolbar__manage'
          aria-label='캘린더 관리'
          onClick={onManageCalendars}
        >
          관리
        </button>
      </div>
    </div>
  );
}
