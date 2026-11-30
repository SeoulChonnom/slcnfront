import { screen } from '@testing-library/react';
import {
  DetailMobileShell,
  getDetailMobileTitle,
} from '@/app/shells/DetailMobileShell';
import { MainDesktopShell } from '@/app/shells/MainDesktopShell';
import {
  getMainMobileTitle,
  MainMobileShell,
} from '@/app/shells/MainMobileShell';
import { PublicShell } from '@/app/shells/PublicShell';
import {
  TRAVEL_EDIT_TITLE,
  TRAVEL_REGISTER_TITLE,
} from '@/domains/travel/utils/travel-titles';
import { TRIP_REGISTER_TITLE } from '@/domains/trip/utils/trip-titles';
import { renderWithProviders } from '@/test/helpers/render';

function topBarTitle() {
  return document.querySelector('.slcn-mobile-topbar__title-text')?.textContent;
}

describe('mobile top bar titles', () => {
  it.each([
    ['/mobile', '홈'],
    ['/mobile/travel', '여행'],
    ['/mobile/travel/travel-1', '여행'],
    ['/mobile/map', '나들이'],
    ['/mobile/inspection', '임장'],
    ['/mobile/inspection/area-1', '임장'],
    ['/mobile/calendar', '달력'],
    ['/mobile/calendar/week', '달력'],
    ['/mobile/shoesRecom', '신발 추천'],
    ['/mobile/house', '내집찾기'],
  ])('names %s after its destination: %s', (pathname, title) => {
    expect(getMainMobileTitle(pathname)).toBe(title);
  });

  it.each([
    ['/mobile/map/trip-1', '나들이'],
    ['/mobile/nike/pegasus', '신발 추천'],
    ['/mobile/map/register', '새 나들이 기록하기'],
    ['/mobile/travel/register', '새 여행 기록하기'],
    ['/mobile/travel/travel-1/edit', '여행 수정'],
    ['/mobile/inspection/register', '임장 계획하기'],
    ['/mobile/inspection/area-1/visit/visit-1/edit', '임장 기록 수정'],
    [
      '/mobile/inspection/area-1/visit/visit-1/property/prop-1/edit',
      '매물 편집',
    ],
    ['/mobile/profile', '마이페이지'],
    ['/mobile/profile/verify', '본인 확인'],
    ['/mobile/profile/edit', '사용자 정보 수정'],
  ])('titles the detail route %s: %s', (pathname, title) => {
    expect(getDetailMobileTitle(pathname)).toBe(title);
  });

  it('uses the same words for authoring screens as the desktop page titles', () => {
    expect(getDetailMobileTitle('/mobile/map/register')).toBe(
      TRIP_REGISTER_TITLE
    );
    expect(getDetailMobileTitle('/mobile/travel/register')).toBe(
      TRAVEL_REGISTER_TITLE
    );
    expect(getDetailMobileTitle('/mobile/travel/x/edit')).toBe(
      TRAVEL_EDIT_TITLE
    );
  });
});

describe('shell components', () => {
  it('renders the desktop shell with header and footer', () => {
    renderWithProviders(
      <MainDesktopShell>
        <p>desktop-content</p>
      </MainDesktopShell>,
      {
        route: '/main',
      }
    );

    expect(screen.getByText('desktop-content')).toBeTruthy();
    expect(screen.getByRole('link', { name: 'SLCN 홈으로 이동' })).toBeTruthy();
    expect(screen.getByText('© 2024 SLCN.')).toBeTruthy();
  });

  it('keeps the global header on the house route and marks 더보기 current', () => {
    renderWithProviders(<MainDesktopShell />, { route: '/main/house' });

    expect(screen.getByRole('link', { name: 'SLCN 홈으로 이동' })).toBeTruthy();
    expect(
      screen
        .getByRole('button', { name: '더보기' })
        .getAttribute('data-current')
    ).toBe('true');
    expect(screen.queryByText('© 2024 SLCN.')).toBeNull();
  });

  it('hides the film footer link only on the desktop home route', () => {
    renderWithProviders(<MainDesktopShell />, { route: '/main' });

    expect(screen.queryByRole('link', { name: /Choi's Film Art/i })).toBeNull();
  });

  it('keeps the film footer link on non-home desktop routes', () => {
    renderWithProviders(<MainDesktopShell />, { route: '/main/calendar' });

    expect(screen.getByRole('link', { name: /Choi's Film Art/i })).toBeTruthy();
  });

  it('renders the mobile shell with top bar and bottom navigation', () => {
    renderWithProviders(
      <MainMobileShell>
        <p>mobile-content</p>
      </MainMobileShell>,
      {
        route: '/mobile',
      }
    );

    expect(screen.getByText('mobile-content')).toBeTruthy();
    expect(topBarTitle()).toBe('홈');
    expect(
      screen.getByRole('navigation', { name: '모바일 하단 내비게이션' })
    ).toBeTruthy();
  });

  it('renders the detail mobile shell without the bottom navigation', () => {
    renderWithProviders(
      <DetailMobileShell title='DETAIL'>
        <p>detail-content</p>
      </DetailMobileShell>,
      {
        route: '/mobile/map/register',
      }
    );

    expect(screen.getByText('detail-content')).toBeTruthy();
    expect(
      screen.getByRole('link', { name: '이전 화면으로 이동' })
    ).toBeTruthy();
    expect(
      screen.queryByRole('navigation', { name: '모바일 하단 내비게이션' })
    ).toBeNull();
  });

  it('titles the travel register route, not the generic detail fallback', () => {
    renderWithProviders(
      <DetailMobileShell title='DETAIL'>
        <p>register-content</p>
      </DetailMobileShell>,
      {
        route: '/mobile/travel/register',
      }
    );

    expect(topBarTitle()).toBe('새 여행 기록하기');
    expect(
      screen
        .getByRole('link', { name: '이전 화면으로 이동' })
        .getAttribute('href')
    ).toBe('/mobile/travel');
  });

  it('titles the travel edit route and points its back arrow at the travel list', () => {
    renderWithProviders(
      <DetailMobileShell title='DETAIL'>
        <p>edit-content</p>
      </DetailMobileShell>,
      {
        route: '/mobile/travel/travel-1/edit',
      }
    );

    expect(topBarTitle()).toBe('여행 수정');
    expect(
      screen
        .getByRole('link', { name: '이전 화면으로 이동' })
        .getAttribute('href')
    ).toBe('/mobile/travel');
  });

  it('renders the public shell as a centered standalone surface', () => {
    renderWithProviders(
      <PublicShell>
        <p>public-content</p>
      </PublicShell>,
      {
        route: '/login',
      }
    );

    expect(screen.getByText('public-content')).toBeTruthy();
    expect(
      screen.queryByRole('navigation', { name: '모바일 하단 내비게이션' })
    ).toBeNull();
    expect(screen.queryByText('Contact . Terms . Privacy')).toBeNull();
  });
});
