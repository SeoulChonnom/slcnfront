import type {
  EventClickArg,
  EventDropArg,
  EventInput,
} from '@fullcalendar/core';
import dayGridPlugin from '@fullcalendar/daygrid';
import interactionPlugin, {
  type EventResizeDoneArg,
} from '@fullcalendar/interaction';
import { CalendarTimelineView } from '@/domains/calendar/components/CalendarTimelineView';

type CalendarMonthViewProps = {
  currentDate: string;
  events: EventInput[];
  selectable?: boolean;
  onSelect: (selection: { start: Date; end: Date; allDay: boolean }) => void;
  onDateClick?: (selection: { date: Date; allDay: boolean }) => void;
  onEventClick: (event: EventClickArg['event']) => void;
  onEventDrop: (arg: EventDropArg) => Promise<void>;
  onEventResize: (arg: EventResizeDoneArg) => Promise<void>;
};

export function CalendarMonthView({
  currentDate,
  events,
  selectable,
  onSelect,
  onDateClick,
  onEventClick,
  onEventDrop,
  onEventResize,
}: CalendarMonthViewProps) {
  return (
    <CalendarTimelineView
      currentDate={currentDate}
      events={events}
      className='slcn-calendar-surface slcn-calendar-surface--month'
      plugins={[dayGridPlugin, interactionPlugin]}
      initialView='dayGridMonth'
      selectable={selectable}
      dayMaxEvents={3}
      fixedWeekCount={false}
      hasDayNumberCells
      onSelect={onSelect}
      onDateClick={onDateClick}
      onEventClick={onEventClick}
      onEventDrop={onEventDrop}
      onEventResize={onEventResize}
    />
  );
}
