import type { PropsWithChildren } from 'react';
import { matchPath, Outlet, useLocation } from 'react-router-dom';
import { MobileTopBar } from '@/components/layout/MobileTopBar';
import { getDestinationForPath } from '@/components/layout/navigation-items';
import {
  INSPECTION_PROPERTY_EDIT_TITLE,
  INSPECTION_REGISTER_TITLE,
  INSPECTION_VISIT_EDIT_TITLE,
} from '@/domains/inspection/utils/inspection-titles';
import { isPropertyEditFromArea } from '@/domains/inspection/utils/property-edit-return';
import {
  TRAVEL_EDIT_TITLE,
  TRAVEL_REGISTER_TITLE,
} from '@/domains/travel/utils/travel-titles';
import { TRIP_REGISTER_TITLE } from '@/domains/trip/utils/trip-titles';
import {
  buildDeviceInspectionAreaDetailPath,
  buildDeviceInspectionAreaListPath,
  buildDeviceInspectionRegisterPath,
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

const INSPECTION_VISIT_EDIT_PATTERN =
  '/mobile/inspection/:areaId/visit/:visitId/edit';
const INSPECTION_PROPERTY_EDIT_PATTERN =
  '/mobile/inspection/:areaId/visit/:visitId/property/:propertyId/edit';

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

  if (pathname.startsWith('/mobile/inspection/register')) {
    return INSPECTION_REGISTER_TITLE;
  }

  if (matchPath(INSPECTION_VISIT_EDIT_PATTERN, pathname)) {
    return INSPECTION_VISIT_EDIT_TITLE;
  }

  if (matchPath(INSPECTION_PROPERTY_EDIT_PATTERN, pathname)) {
    return INSPECTION_PROPERTY_EDIT_TITLE;
  }

  return getDestinationForPath(pathname, 'mobile')?.label ?? 'DETAIL';
}

/** Where an inspection authoring screen's own exit goes, or null for any other path. */
function getInspectionAuthoringBackHref(pathname: string, search: string) {
  if (pathname.startsWith('/mobile/inspection/register')) {
    return buildDeviceInspectionAreaListPath('mobile');
  }

  const visitEdit = matchPath(INSPECTION_VISIT_EDIT_PATTERN, pathname);

  if (visitEdit?.params.areaId) {
    return buildDeviceInspectionAreaDetailPath(
      'mobile',
      visitEdit.params.areaId
    );
  }

  const propertyEdit = matchPath(INSPECTION_PROPERTY_EDIT_PATTERN, pathname);
  const { areaId, visitId } = propertyEdit?.params ?? {};

  if (!areaId || !visitId) {
    return null;
  }

  /* Mirrors InspectionPropertyEditSection's goBack(): opened from the area
     detail it returns there, otherwise to the register wizard's draft. */
  return isPropertyEditFromArea(new URLSearchParams(search))
    ? `${buildDeviceInspectionAreaDetailPath('mobile', areaId)}?visit=${encodeURIComponent(visitId)}`
    : `${buildDeviceInspectionRegisterPath('mobile')}?draft=${visitId}`;
}

function getDetailMobileBackHref(pathname: string, search: string) {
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

  return (
    getInspectionAuthoringBackHref(pathname, search) ??
    buildDeviceRootPath('mobile')
  );
}

export function DetailMobileShell({
  children,
  className,
  title = 'DETAIL',
}: DetailMobileShellProps) {
  const { pathname, search } = useLocation();
  const resolvedTitle =
    title === 'DETAIL' ? getDetailMobileTitle(pathname) : title;
  const isProfileRoute = pathname.startsWith('/mobile/profile');

  return (
    <div className={cn('slcn-shell-detail-mobile', className)}>
      <MobileTopBar
        title={resolvedTitle}
        backHref={getDetailMobileBackHref(pathname, search)}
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
