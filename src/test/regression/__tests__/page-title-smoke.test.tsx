import { screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { AppRouter } from '@/app/router/AppRouter';
import { resetAuthStore, useAuthStore } from '@/domains/auth/store/auth-store';
import { renderWithMinimalProviders } from '@/test/helpers/render';

const pendingList = {
  data: undefined,
  isPending: true,
  isError: false,
  refetch: vi.fn(),
};

vi.mock('@/domains/travel/hooks/useTravelList', () => ({
  useTravelList: () => pendingList,
}));

vi.mock('@/domains/trip/hooks/useTripList', () => ({
  useTripList: () => pendingList,
}));

vi.mock('@/domains/inspection/hooks/useInspectionAreaList', () => ({
  useInspectionAreaList: () => pendingList,
}));

type ScreenCase = {
  route: string;
  /** Text of the screen's only `<h1>`. */
  title: string;
  /** Whether the mobile top bar already shows these words above the body. */
  topBar?: string;
};

const SCREENS: ScreenCase[] = [
  { route: '/travel', title: '여행', topBar: '여행' },
  { route: '/map', title: '나들이', topBar: '나들이' },
  { route: '/inspection', title: '임장', topBar: '임장' },
  { route: '/shoesRecom', title: '신발 추천', topBar: '신발 추천' },
  { route: '/travel/register', title: '새 여행 기록하기' },
  { route: '/map/register', title: '새 나들이 기록하기' },
  {
    route: '/inspection/register',
    title: '임장 계획하기',
    topBar: '임장 계획하기',
  },
];

function topBarTitle() {
  return document.querySelector('.slcn-mobile-topbar__title-text');
}

describe('page titles', () => {
  beforeEach(() => {
    resetAuthStore();
    useAuthStore.setState({
      hydrated: true,
      accessToken: 'demo-token',
      userInfo: { name: 'SLCN Demo', userName: 'demo', roleList: ['admin'] },
      restoreState: 'success',
    });
  });

  afterEach(() => {
    resetAuthStore();
  });

  describe.each(['main', 'mobile'] as const)('on %s', (device) => {
    it.each(SCREENS)(
      'renders exactly one <h1> on $route',
      async (screenCase) => {
        renderWithMinimalProviders(<AppRouter />, {
          route: `/${device}${screenCase.route}`,
        });

        await screen.findByRole('heading', { level: 1 });

        const headings = screen.getAllByRole('heading', { level: 1 });
        expect(headings.map((heading) => heading.textContent)).toEqual([
          screenCase.title,
        ]);
      }
    );
  });

  it.each(SCREENS.filter((screenCase) => screenCase.topBar))(
    'keeps the mobile top bar a non-heading that matches the <h1> on $route',
    async (screenCase) => {
      renderWithMinimalProviders(<AppRouter />, {
        route: `/mobile${screenCase.route}`,
      });

      const heading = await screen.findByRole('heading', { level: 1 });

      expect(topBarTitle()?.tagName).toBe('P');
      expect(topBarTitle()?.textContent).toBe(screenCase.topBar);
      expect(heading.textContent).toBe(screenCase.topBar);
      // Visually hidden, not removed: the utility class is the only thing
      // keeping the repeated words off the screen.
      expect(heading.className).toBe('slcn-visually-hidden');
    }
  );

  it('names the desktop list headings after the destination, without a brand prefix', async () => {
    renderWithMinimalProviders(<AppRouter />, { route: '/main/shoesRecom' });

    const heading = await screen.findByRole('heading', { level: 1 });

    expect(heading.textContent).toBe('신발 추천');
    expect(heading.className).not.toContain('slcn-visually-hidden');
  });
});
