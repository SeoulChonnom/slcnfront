import { matchPath } from 'react-router-dom';
import {
  type DeviceType,
  RESERVED_SHOE_BRAND_SEGMENTS,
} from '@/app/router/route-constants';
import {
  buildDeviceCalendarMonthPath,
  buildDeviceHousePath,
  buildDeviceInspectionAreaListPath,
  buildDeviceRootPath,
  buildDeviceShoesCatalogPath,
  buildDeviceTravelListPath,
  buildDeviceTripListPath,
} from '@/lib/routing/route-builders';

export type NavigationIconName =
  | 'home'
  | 'trip'
  | 'travel'
  | 'calendar'
  | 'inspection'
  | 'more';

type NavigationPlacement = 'primary' | 'more';

export type NavigationItem = {
  id:
    | 'home'
    | 'travel'
    | 'trip'
    | 'inspection'
    | 'calendar'
    | 'shoes'
    | 'house';
  /** The one name of the destination, used verbatim by both devices. */
  label: string;
  to: string;
  placement: NavigationPlacement;
  /** Stable key for the icon, so renaming a label never drops its glyph. */
  icon?: NavigationIconName;
  end?: boolean;
};

/** Label of the control that opens the More destinations. */
export const MORE_NAVIGATION_LABEL = '더보기';

/**
 * The single list of destinations, in display order (DESIGN.md section 10).
 * Desktop header and mobile tab bar both derive from this list.
 */
export function getNavigationDestinations(
  device: DeviceType
): NavigationItem[] {
  return [
    {
      id: 'home',
      label: '홈',
      icon: 'home',
      to: buildDeviceRootPath(device),
      placement: 'primary',
      end: true,
    },
    {
      id: 'travel',
      label: '여행',
      icon: 'travel',
      to: buildDeviceTravelListPath(device),
      placement: 'primary',
    },
    {
      id: 'trip',
      label: '나들이',
      icon: 'trip',
      to: buildDeviceTripListPath(device),
      placement: 'primary',
    },
    {
      id: 'inspection',
      label: '임장',
      icon: 'inspection',
      to: buildDeviceInspectionAreaListPath(device),
      placement: 'primary',
    },
    {
      id: 'calendar',
      label: '달력',
      icon: 'calendar',
      to: buildDeviceCalendarMonthPath(device),
      placement: 'primary',
    },
    {
      id: 'shoes',
      label: '신발 추천',
      to: buildDeviceShoesCatalogPath(device),
      placement: 'more',
    },
    {
      id: 'house',
      label: '내집찾기',
      to: buildDeviceHousePath(device),
      placement: 'more',
    },
  ];
}

/** The one name of a destination, for page titles that must say it verbatim. */
export function getDestinationLabel(id: NavigationItem['id']): string {
  const item = getNavigationDestinations('main').find((it) => it.id === id);
  if (!item) {
    throw new Error(`Unknown navigation destination: ${id}`);
  }
  return item.label;
}

/**
 * The destination a route belongs to, or undefined for routes outside every
 * destination (profile, login). The mobile top bar derives its title from it,
 * so a destination is never named by a second hand-written table.
 */
export function getDestinationForPath(
  pathname: string,
  device: DeviceType
): NavigationItem | undefined {
  const destinations = getNavigationDestinations(device);
  return (
    destinations.find(
      (item) =>
        item.placement === 'primary' &&
        matchPath({ path: item.to, end: item.end ?? false }, pathname) !== null
    ) ??
    destinations.find(
      (item) =>
        item.placement === 'more' && isMoreItemCurrent(item, pathname, device)
    )
  );
}

export function getPrimaryNavigationItems(device: DeviceType) {
  return getNavigationDestinations(device).filter(
    (item) => item.placement === 'primary'
  );
}

export function getMoreNavigationItems(device: DeviceType) {
  return getNavigationDestinations(device).filter(
    (item) => item.placement === 'more'
  );
}

/**
 * Whether the route belongs to a More destination. The shoes destination also
 * owns the shoe detail route (`/:brand/:shoesName`), which is told apart from
 * every other two-segment route by its brand not being a reserved segment.
 */
export function isMoreItemCurrent(
  item: NavigationItem,
  pathname: string,
  device: DeviceType
) {
  if (matchPath({ path: item.to, end: false }, pathname)) {
    return true;
  }

  if (item.id !== 'shoes') {
    return false;
  }

  const detail = matchPath(
    `${buildDeviceRootPath(device)}/:brand/:shoesName`,
    pathname
  );
  return (
    detail !== null &&
    !RESERVED_SHOE_BRAND_SEGMENTS.includes(detail.params.brand ?? '')
  );
}

export function isMoreSectionCurrent(pathname: string, device: DeviceType) {
  return getMoreNavigationItems(device).some((item) =>
    isMoreItemCurrent(item, pathname, device)
  );
}
