import type {
  EventClickArg,
  EventDropArg,
  EventInput,
} from '@fullcalendar/core';
import interactionPlugin, {
  type EventResizeDoneArg,
} from '@fullcalendar/interaction';
import timeGridPlugin from '@fullcalendar/timegrid';
import dayjs from 'dayjs';
import { CalendarTimelineView } from '@/domains/calendar/components/CalendarTimelineView';

type CalendarWeekViewProps = {
  currentDate: string;
  events: EventInput[];
  selectable?: boolean;
  onSelect: (selection: { start: Date; end: Date; allDay: boolean }) => void;
  onDateClick?: (selection: { date: Date; allDay: boolean }) => void;
  onEventClick: (event: EventClickArg['event']) => void;
  onEventDrop: (arg: EventDropArg) => Promise<void>;
  onEventResize: (arg: EventResizeDoneArg) => Promise<void>;
};

const SLOT_MIN_HOUR = 7;
const DEFAULT_SCROLL_TIME = '08:00:00';
/** Hours of context kept above the time the grid opens on. */
const SCROLL_LEAD_HOURS = 1;
/**
 * The week grid scrolls inside its own frame so the day headers stay in view;
 * 1.375rem per half hour makes the full grid taller than this.
 */
const WEEK_GRID_HEIGHT = 'max(24rem, calc(100dvh - 20rem))';

function formatScrollTime(hour: number, minute = 0) {
  const clamped = Math.max(hour, SLOT_MIN_HOUR);
  return `${String(clamped).padStart(2, '0')}:${String(minute).padStart(2, '0')}:00`;
}

function findFirstTimedEventStart(
  events: EventInput[],
  weekStart: dayjs.Dayjs
): dayjs.Dayjs | null {
  const weekEnd = weekStart.add(7, 'day');
  let first: dayjs.Dayjs | null = null;

  for (const event of events) {
    if (event.allDay || !event.start) {
      continue;
    }

    const start = dayjs(event.start as string | number | Date);

    if (
      !start.isValid() ||
      start.isBefore(weekStart) ||
      !start.isBefore(weekEnd)
    ) {
      continue;
    }

    const minutes = start.hour() * 60 + start.minute();

    if (!first || minutes < first.hour() * 60 + first.minute()) {
      first = start;
    }
  }

  return first;
}

/**
 * Where the week grid opens: an hour before the current time when the week
 * holds today, otherwise an hour before the earliest timed event that week,
 * otherwise the morning.
 */
export function resolveWeekScrollTime(
  currentDate: string,
  events: EventInput[],
  now: dayjs.Dayjs = dayjs()
): string {
  const weekStart = dayjs(currentDate).startOf('week');

  if (now.isSame(weekStart, 'week')) {
    return formatScrollTime(now.hour() - SCROLL_LEAD_HOURS, now.minute());
  }

  const firstEvent = findFirstTimedEventStart(events, weekStart);

  return firstEvent
    ? formatScrollTime(
        firstEvent.hour() - SCROLL_LEAD_HOURS,
        firstEvent.minute()
      )
    : DEFAULT_SCROLL_TIME;
}

export function CalendarWeekView({
  currentDate,
  events,
  selectable,
  onSelect,
  onDateClick,
  onEventClick,
  onEventDrop,
  onEventResize,
}: CalendarWeekViewProps) {
  return (
    <CalendarTimelineView
      currentDate={currentDate}
      events={events}
      className='slcn-calendar-surface slcn-calendar-surface--week'
      plugins={[timeGridPlugin, interactionPlugin]}
      initialView='timeGridWeek'
      selectable={selectable}
      nowIndicator
      allDaySlot
      height={WEEK_GRID_HEIGHT}
      scrollTime={resolveWeekScrollTime(currentDate, events)}
      slotMinTime='07:00:00'
      slotMaxTime='23:00:00'
      onSelect={onSelect}
      onDateClick={onDateClick}
      onEventClick={onEventClick}
      onEventDrop={onEventDrop}
      onEventResize={onEventResize}
    />
  );
}
