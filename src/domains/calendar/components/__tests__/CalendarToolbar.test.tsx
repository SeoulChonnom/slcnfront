import { screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { CalendarToolbar } from '@/domains/calendar/components/CalendarToolbar';
import { renderWithProviders } from '@/test/helpers/render';

const CALENDAR = {
  id: 'cal-1',
  name: '아영',
  backgroundColor: '#fe9fc8',
  borderColor: '#fe9fc8',
  textColor: '#111111',
  visible: true,
  editable: true,
  startEditable: true,
  durationEditable: true,
  sortOrder: 1,
};

function renderToolbar(
  visibleCalendarIds: string[],
  activeView: 'month' | 'week' = 'month',
  calendar = CALENDAR
) {
  return renderWithProviders(
    <CalendarToolbar
      navigation={{
        label: '2026년 4월',
        currentDate: '2026-04-01',
        activeView,
        onViewChange: vi.fn(),
        onPrev: vi.fn(),
        onToday: vi.fn(),
        onNext: vi.fn(),
      }}
      filters={{
        calendars: [calendar],
        visibleCalendarIds,
        createDisabled: false,
        onToggleCalendar: vi.fn(),
        onCreate: vi.fn(),
      }}
      onManageCalendars={vi.fn()}
    />
  );
}

describe('CalendarToolbar structure', () => {
  it('keeps the manage link in the legend row, after the chips', () => {
    const { container } = renderToolbar(['cal-1']);

    const legendRow = container.querySelector(
      '.slcn-calendar-toolbar__legend-row'
    );
    const manage = screen.getByRole('button', { name: '캘린더 관리' });

    expect(legendRow?.contains(manage)).toBe(true);
    expect(manage.classList.contains('slcn-button')).toBe(false);
    expect(manage.textContent).toBe('관리');
    expect(legendRow?.lastElementChild).toBe(manage);
  });

  it('renders exactly one primary add action and one h1', () => {
    const { container } = renderToolbar(['cal-1']);

    const primaries = container.querySelectorAll(
      '.slcn-button[data-variant="primary"]'
    );

    expect(primaries).toHaveLength(1);
    expect(primaries[0].textContent).toContain('일정 추가');
    expect(container.querySelectorAll('h1')).toHaveLength(1);
  });

  it('puts the title, navigation, view switch and add action in one main row', () => {
    const { container } = renderToolbar(['cal-1']);

    const main = container.querySelector('.slcn-calendar-toolbar__main');

    expect(main?.contains(screen.getByRole('heading', { level: 1 }))).toBe(
      true
    );
    expect(main?.contains(screen.getByRole('tab', { name: '주' }))).toBe(true);
    expect(
      main?.contains(screen.getByRole('button', { name: '일정 추가' }))
    ).toBe(true);
  });

  it('fills a selected chip with the calendar colour and marks it pressed', () => {
    renderToolbar(['cal-1']);

    const chip = screen.getByRole('button', { name: '아영' });

    expect(chip.getAttribute('aria-pressed')).toBe('true');
    expect(chip.getAttribute('data-active')).toBe('true');
    expect(chip.style.backgroundColor).not.toBe('');
  });

  it('leaves an unselected chip unfilled and not pressed', () => {
    renderToolbar([]);

    const chip = screen.getByRole('button', { name: '아영' });

    expect(chip.getAttribute('aria-pressed')).toBe('false');
    expect(chip.getAttribute('data-active')).toBe('false');
    expect(chip.style.backgroundColor).toBe('');
  });
});

describe('CalendarToolbar week view and chips', () => {
  it('labels the arrows by the active view', () => {
    const { unmount } = renderToolbar(['cal-1'], 'week');

    expect(screen.getByRole('button', { name: '이전 주' })).toBeTruthy();
    expect(screen.getByRole('button', { name: '다음 주' })).toBeTruthy();
    unmount();

    renderToolbar(['cal-1'], 'month');

    expect(screen.getByRole('button', { name: '이전 달' })).toBeTruthy();
    expect(screen.getByRole('button', { name: '다음 달' })).toBeTruthy();
  });

  it('keeps the today button inside the nav pill, whose buttons never shrink', () => {
    const { container } = renderToolbar(['cal-1'], 'week');

    const nav = container.querySelector('.slcn-calendar-toolbar__nav');
    const today = screen.getByRole('button', { name: '오늘' });

    expect(nav?.contains(today)).toBe(true);
    expect(today.textContent).toBe('오늘');
  });

  it('picks a chip text colour that reaches 4.5:1 on the calendar colour', () => {
    renderToolbar(['cal-1'], 'month', {
      ...CALENDAR,
      backgroundColor: '#1a73e8',
      textColor: '#111111',
    });

    const chip = screen.getByRole('button', { name: '아영' });

    expect(chip.style.color).toBe('rgb(255, 255, 255)');
  });
});

describe('CalendarToolbar', () => {
  it('renders navigation, view toggle and create action', async () => {
    const onPrev = vi.fn();
    const onToday = vi.fn();
    const onNext = vi.fn();
    const onCreate = vi.fn();
    const onManageCalendars = vi.fn();
    const onViewChange = vi.fn();
    const onToggleCalendar = vi.fn();
    const { user } = renderWithProviders(
      <CalendarToolbar
        navigation={{
          label: '2026년 4월',
          currentDate: '2026-04-01',
          activeView: 'month',
          onViewChange,
          onPrev,
          onToday,
          onNext,
        }}
        filters={{
          calendars: [
            {
              id: 'cal-1',
              name: '아영',
              backgroundColor: '#fe9fc8',
              borderColor: '#fe9fc8',
              textColor: '#111111',
              visible: true,
              editable: true,
              startEditable: true,
              durationEditable: true,
              sortOrder: 1,
            },
          ],
          visibleCalendarIds: ['cal-1'],
          createDisabled: false,
          onToggleCalendar,
          onCreate,
        }}
        onManageCalendars={onManageCalendars}
      />
    );

    expect(screen.getByText('2026년 4월')).toBeTruthy();

    await user.click(screen.getByRole('button', { name: '이전 달' }));
    await user.click(screen.getByRole('button', { name: '오늘' }));
    await user.click(screen.getByRole('button', { name: '다음 달' }));
    await user.click(screen.getByRole('tab', { name: '주' }));
    await user.click(screen.getByRole('button', { name: '일정 추가' }));
    await user.click(screen.getByRole('button', { name: '캘린더 관리' }));

    expect(onPrev).toHaveBeenCalledTimes(1);
    expect(onToday).toHaveBeenCalledTimes(1);
    expect(onNext).toHaveBeenCalledTimes(1);
    expect(onViewChange).toHaveBeenCalledWith('week');
    expect(onCreate).toHaveBeenCalledTimes(1);
    expect(onManageCalendars).toHaveBeenCalledTimes(1);
  });
});
