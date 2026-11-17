import { screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { AppRouter } from '@/app/router/AppRouter';
import { resetAuthStore, useAuthStore } from '@/domains/auth/store/auth-store';
import { renderWithMinimalProviders } from '@/test/helpers/render';

vi.mock('@/domains/inspection/components/InspectionRegisterSection', () => ({
  InspectionRegisterSection: () => (
    <h1 className='slcn-visually-hidden'>임장 계획하기</h1>
  ),
}));

vi.mock('@/domains/inspection/components/InspectionVisitEditSection', () => ({
  InspectionVisitEditSection: () => (
    <h1 className='slcn-visually-hidden'>임장 기록 수정</h1>
  ),
}));

vi.mock(
  '@/domains/inspection/components/InspectionPropertyEditSection',
  () => ({
    InspectionPropertyEditSection: () => (
      <h1 className='slcn-visually-hidden'>매물 편집</h1>
    ),
  })
);

const TAB_BAR = { name: '모바일 하단 내비게이션' };

function topBarTitle() {
  return document.querySelector('.slcn-mobile-topbar__title-text')?.textContent;
}

function backHref() {
  return screen
    .getByRole('link', { name: '이전 화면으로 이동' })
    .getAttribute('href');
}

describe('mobile inspection authoring routes', () => {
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

  it.each([
    ['/mobile/inspection/register', '임장 계획하기', '/mobile/inspection'],
    [
      '/mobile/inspection/area-1/visit/visit-1/edit',
      '임장 기록 수정',
      '/mobile/inspection/area-1',
    ],
    [
      '/mobile/inspection/area-1/visit/visit-1/property/prop-1/edit',
      '매물 편집',
      '/mobile/inspection/register?draft=visit-1',
    ],
    [
      '/mobile/inspection/area-1/visit/visit-1/property/prop-1/edit?from=area',
      '매물 편집',
      '/mobile/inspection/area-1?visit=visit-1',
    ],
  ])(
    'shows %s in the detail shell without a tab bar',
    async (route, title, back) => {
      renderWithMinimalProviders(<AppRouter />, { route });

      const heading = await screen.findByRole('heading', { level: 1 });

      expect(heading.textContent).toBe(title);
      expect(topBarTitle()).toBe(title);
      expect(backHref()).toBe(back);
      expect(screen.queryByRole('navigation', TAB_BAR)).toBeNull();
    }
  );
});
