import { screen, within } from '@testing-library/react';
import { MobileBottomNav } from '@/components/layout/MobileBottomNav';
import { renderWithProviders } from '@/test/helpers/render';

const SLOTS = ['홈', '여행', '나들이', '임장', '달력', '더보기'];

function slotLabels() {
  return within(screen.getByRole('navigation'))
    .getAllByRole('listitem')
    .map((item) => item.textContent);
}

describe('MobileBottomNav', () => {
  it('renders labels and marks the active route', () => {
    renderWithProviders(<MobileBottomNav />, {
      route: '/mobile/calendar',
    });

    expect(slotLabels()).toEqual(SLOTS);
    expect(
      screen.getByRole('link', { name: '달력' }).getAttribute('aria-current')
    ).toBe('page');
    // The icon is keyed on a stable name, not the visible label.
    expect(
      screen.getByRole('link', { name: '나들이' }).querySelector('svg')
    ).toBeTruthy();
    expect(
      screen.getByRole('button', { name: '더보기' }).querySelector('svg')
    ).toBeTruthy();
  });

  it('renders the same six slots on home and on another route', () => {
    const home = renderWithProviders(<MobileBottomNav />, {
      route: '/mobile',
    });
    const onHome = slotLabels();
    home.unmount();
    renderWithProviders(<MobileBottomNav />, { route: '/mobile/travel' });

    expect(onHome).toEqual(SLOTS);
    expect(slotLabels()).toEqual(onHome);
  });

  it('opens a menu above the bar listing the More destinations', async () => {
    const { user } = renderWithProviders(<MobileBottomNav />, {
      route: '/mobile/calendar',
    });
    const trigger = screen.getByRole('button', { name: '더보기' });

    expect(trigger.getAttribute('aria-expanded')).toBe('false');
    await user.click(trigger);

    expect(trigger.getAttribute('aria-expanded')).toBe('true');
    expect(trigger.getAttribute('aria-haspopup')).toBe('menu');
    const menu = screen.getByRole('menu', { name: '더보기' });
    expect(trigger.getAttribute('aria-controls')).toBe(menu.id);
    expect(
      within(menu)
        .getAllByRole('menuitem')
        .map((item) => [item.textContent, item.getAttribute('href')])
    ).toEqual([
      ['신발 추천', '/mobile/shoesRecom'],
      ['내집찾기', '/mobile/house'],
    ]);
  });

  it('closes the menu with Escape, an outside press, or choosing an item', async () => {
    const { user } = renderWithProviders(<MobileBottomNav />, {
      route: '/mobile/calendar',
    });
    const trigger = screen.getByRole('button', { name: '더보기' });

    await user.click(trigger);
    await user.keyboard('{Escape}');
    expect(screen.queryByRole('menu')).toBeNull();
    expect(document.activeElement).toBe(trigger);

    await user.click(trigger);
    await user.click(document.body);
    expect(screen.queryByRole('menu')).toBeNull();

    await user.click(trigger);
    await user.click(screen.getByRole('menuitem', { name: '내집찾기' }));
    expect(screen.queryByRole('menu')).toBeNull();
  });

  it('moves between menu items with the arrow keys', async () => {
    const { user } = renderWithProviders(<MobileBottomNav />, {
      route: '/mobile/calendar',
    });
    await user.click(screen.getByRole('button', { name: '더보기' }));

    expect(document.activeElement).toBe(
      screen.getByRole('menuitem', { name: '신발 추천' })
    );
    await user.keyboard('{ArrowDown}');
    expect(document.activeElement).toBe(
      screen.getByRole('menuitem', { name: '내집찾기' })
    );
  });

  it.each([
    ['/mobile/shoesRecom', '신발 추천'],
    ['/mobile/nike/pegasus', '신발 추천'],
    ['/mobile/house', '내집찾기'],
  ])('marks 더보기 as current on %s', async (route, itemName) => {
    const { user } = renderWithProviders(<MobileBottomNav />, { route });
    const trigger = screen.getByRole('button', { name: '더보기' });

    expect(trigger.getAttribute('data-current')).toBe('true');
    await user.click(trigger);
    expect(
      screen
        .getByRole('menuitem', { name: itemName })
        .getAttribute('aria-current')
    ).toBe('page');
  });

  it.each([
    '/mobile/travel',
    '/mobile/travel/abc',
    '/mobile/calendar/week',
    '/mobile/inspection/area-1',
    '/mobile/profile/edit',
  ])('does not mark 더보기 as current on %s', (route) => {
    renderWithProviders(<MobileBottomNav />, { route });

    expect(
      screen
        .getByRole('button', { name: '더보기' })
        .getAttribute('data-current')
    ).toBeNull();
  });
});
