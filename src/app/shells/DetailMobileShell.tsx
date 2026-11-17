import type { PropsWithChildren } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { MobileTopBar } from '@/components/layout/MobileTopBar';
import { getDestinationForPath } from '@/components/layout/navigation-items';
import {
  TRAVEL_EDIT_TITLE,
  TRAVEL_REGISTER_TITLE,
} from '@/domains/travel/utils/travel-titles';
import { TRIP_REGISTER_TITLE } from '@/domains/trip/utils/trip-titles';
import {
  buildDeviceProfilePath,
  buildDeviceRootPath,
  buildDeviceTravelListPath,
  buildDeviceTripListPath,
} from '@/lib/routing/route-builders';
import { cn } from '@/lib/utils/cn';

type DetailMobileShellProps = PropsWithChildren<{
  className?: string;
  title?: string;
}>;

export function getDetailMobileTitle(pathname: string) {
  if (pathname.startsWith('/mobile/profile/edit')) {
    return '사용자 정보 수정';
  }

  if (pathname.startsWith('/mobile/profile/verify')) {
    return '본인 확인';
  }

  if (pathname.startsWith('/mobile/profile')) {
    return '마이페이지';
  }

  /* Authoring screens carry their desktop page title; every other screen
     of this shell (outing detail, shoe detail) is named after its
     destination. */
  if (pathname.startsWith('/mobile/map/register')) {
    return TRIP_REGISTER_TITLE;
  }

  if (pathname.startsWith('/mobile/travel/register')) {
    return TRAVEL_REGISTER_TITLE;
  }

  if (pathname.startsWith('/mobile/travel/') && pathname.endsWith('/edit')) {
    return TRAVEL_EDIT_TITLE;
  }

  return getDestinationForPath(pathname, 'mobile')?.label ?? 'DETAIL';
}

function getDetailMobileBackHref(pathname: string) {
  if (
    pathname.startsWith('/mobile/profile/verify') ||
    pathname.startsWith('/mobile/profile/edit')
  ) {
    return buildDeviceProfilePath('mobile');
  }

  /* Register is entered from the trip list and returns to it on save, so
     the back arrow has to land there too rather than on the mobile home. */
  if (pathname.startsWith('/mobile/map/register')) {
    return buildDeviceTripListPath('mobile');
  }

  /* Both travel register and travel edit cancel back to the travel list
     (see TravelRegisterSection's own handleCancel, which does the same for
     both modes), so the shell's back arrow matches that in-page behaviour
     rather than sending edit back to the mobile home. */
  if (
    pathname.startsWith('/mobile/travel/register') ||
    (pathname.startsWith('/mobile/travel/') && pathname.endsWith('/edit'))
  ) {
    return buildDeviceTravelListPath('mobile');
  }

  return buildDeviceRootPath('mobile');
}

export function DetailMobileShell({
  children,
  className,
  title = 'DETAIL',
}: DetailMobileShellProps) {
  const { pathname } = useLocation();
  const resolvedTitle =
    title === 'DETAIL' ? getDetailMobileTitle(pathname) : title;
  const isProfileRoute = pathname.startsWith('/mobile/profile');

  return (
    <div className={cn('slcn-shell-detail-mobile', className)}>
      <MobileTopBar
        title={resolvedTitle}
        backHref={getDetailMobileBackHref(pathname)}
      />
      <main
        className={cn(
          'slcn-shell-detail-mobile__main',
          isProfileRoute && 'slcn-shell-detail-mobile__main--profile'
        )}
      >
        {children ?? <Outlet />}
      </main>
    </div>
  );
}
