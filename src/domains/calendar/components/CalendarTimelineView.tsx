import '@fullcalendar/core/internal';
import '@fullcalendar/daygrid/internal';
import '@fullcalendar/timegrid/internal';
import type {
  DateSelectArg,
  DayCellContentArg,
  EventClickArg,
  EventDropArg,
  EventInput,
} from '@fullcalendar/core';
import koLocale from '@fullcalendar/core/locales/ko';
import type { EventResizeDoneArg } from '@fullcalendar/interaction';
import FullCalendar from '@fullcalendar/react';
import type { ComponentProps } from 'react';

type CalendarTimelineViewProps = {
  currentDate: string;
  events: EventInput[];
  className: string;
  plugins: ComponentProps<typeof FullCalendar>['plugins'];
  initialView: string;
  height?: string | number;
  selectable?: boolean;
  dayMaxEvents?: number;
  fixedWeekCount?: boolean;
  nowIndicator?: boolean;
  allDaySlot?: boolean;
  slotMinTime?: string;
  slotMaxTime?: string;
  scrollTime?: string;
  /** Show the bare day numeral in each cell (month grid only). */
  hasDayNumberCells?: boolean;
  onSelect: (selection: { start: Date; end: Date; allDay: boolean }) => void;
  onDateClick?: (selection: { date: Date; allDay: boolean }) => void;
  onEventClick: (event: EventClickArg['event']) => void;
  onEventDrop: (arg: EventDropArg) => Promise<void>;
  onEventResize: (arg: EventResizeDoneArg) => Promise<void>;
};

/**
 * A custom `dayCellContent` makes FullCalendar print it in every day cell it
 * renders, including the week view's all-day row and each time column, which
 * is how a date came to appear three times in the week view. So it is only
 * supplied for the month grid, where the numeral is the cell's label.
 */
function renderDayNumber(arg: DayCellContentArg) {
  return String(arg.date.getDate());
}

export function CalendarTimelineView({
  currentDate,
  events,
  className,
  plugins,
  initialView,
  height = 'auto',
  selectable = true,
  dayMaxEvents,
  fixedWeekCount,
  nowIndicator,
  allDaySlot,
  slotMinTime,
  slotMaxTime,
  scrollTime,
  hasDayNumberCells = false,
  onSelect,
  onDateClick,
  onEventClick,
  onEventDrop,
  onEventResize,
}: CalendarTimelineViewProps) {
  return (
    <div className={className}>
      <FullCalendar
        key={`${initialView}-${currentDate}`}
        plugins={plugins}
        locale={koLocale}
        initialView={initialView}
        initialDate={currentDate}
        headerToolbar={false}
        dayCellContent={hasDayNumberCells ? renderDayNumber : undefined}
        eventDidMount={(arg) => {
          const color =
            arg.event.backgroundColor || arg.event.borderColor || '';
          if (color) {
            arg.el.style.setProperty('--slcn-event-color', color);
          }
        }}
        events={events}
        height={height}
        selectable={selectable}
        dayMaxEvents={dayMaxEvents}
        fixedWeekCount={fixedWeekCount}
        nowIndicator={nowIndicator}
        allDaySlot={allDaySlot}
        slotMinTime={slotMinTime}
        slotMaxTime={slotMaxTime}
        scrollTime={scrollTime}
        eventDisplay='block'
        select={(selection: DateSelectArg) => {
          onSelect({
            start: selection.start,
            end: selection.end,
            allDay: selection.allDay,
          });
        }}
        dateClick={
          onDateClick
            ? (click) => {
                onDateClick({
                  date: click.date,
                  allDay: click.allDay,
                });
              }
            : undefined
        }
        eventClick={(click) => onEventClick(click.event)}
        eventDrop={async (arg) => {
          await onEventDrop(arg);
        }}
        eventResize={async (arg) => {
          await onEventResize(arg);
        }}
      />
    </div>
  );
}
