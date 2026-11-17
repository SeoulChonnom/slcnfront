import dayjs from 'dayjs';
import { describe, expect, it } from 'vitest';
import { resolveWeekScrollTime } from '@/domains/calendar/components/CalendarWeekView';

// 2026-11-18 is a Wednesday; its week starts Sunday 2026-11-15.
const NOW = dayjs('2026-11-18T15:30:00');

describe('resolveWeekScrollTime', () => {
  it('opens an hour before the current time when the week holds today', () => {
    expect(resolveWeekScrollTime('2026-11-17', [], NOW)).toBe('14:30:00');
  });

  it('never scrolls above the first visible slot', () => {
    expect(
      resolveWeekScrollTime('2026-11-17', [], dayjs('2026-11-18T07:10:00'))
    ).toBe('07:10:00');
  });

  it('opens an hour before the first timed event of another week', () => {
    const events = [
      { id: 'a', start: '2026-12-02T18:00:00' },
      { id: 'b', start: '2026-12-03T10:30:00' },
      { id: 'c', start: '2026-12-02T08:00:00', allDay: true },
    ];

    expect(resolveWeekScrollTime('2026-12-02', events, NOW)).toBe('09:30:00');
  });

  it('ignores events outside the displayed week', () => {
    const events = [{ id: 'a', start: '2026-12-20T09:00:00' }];

    expect(resolveWeekScrollTime('2026-12-02', events, NOW)).toBe('08:00:00');
  });

  it('falls back to the morning for an empty week', () => {
    expect(resolveWeekScrollTime('2026-12-02', [], NOW)).toBe('08:00:00');
  });
});
