import { NavLink, useLocation } from 'react-router-dom';
import type { DeviceType } from '@/app/router/route-constants';
import { NavigationMoreMenu } from '@/components/layout/NavigationMoreMenu';
import {
  getPrimaryNavigationItems,
  MORE_NAVIGATION_LABEL,
  type NavigationIconName,
} from '@/components/layout/navigation-items';
import { buildDeviceRootPath } from '@/lib/routing/route-builders';
import { cn } from '@/lib/utils/cn';

type MobileBottomNavProps = {
  className?: string;
  device?: DeviceType;
};

function NavIcon({ name }: { name?: NavigationIconName }) {
  if (name === 'home') {
    return (
      <svg
        width='22'
        height='22'
        viewBox='0 0 24 24'
        fill='none'
        stroke='currentColor'
        strokeWidth='1.9'
        aria-hidden='true'
      >
        <path d='M4 10.5L12 4l8 6.5' />
        <path d='M6 9.5V20h12V9.5' />
      </svg>
    );
  }
  if (name === 'trip') {
    return (
      <svg
        width='22'
        height='22'
        viewBox='0 0 24 24'
        fill='none'
        stroke='currentColor'
        strokeWidth='1.9'
        aria-hidden='true'
      >
        <path d='M12 21s-7-5.3-7-11a7 7 0 0114 0c0 5.7-7 11-7 11z' />
        <circle cx='12' cy='10' r='2.2' />
      </svg>
    );
  }
  if (name === 'travel') {
    return (
      <svg
        width='22'
        height='22'
        viewBox='0 0 24 24'
        fill='none'
        stroke='currentColor'
        strokeWidth='1.9'
        aria-hidden='true'
      >
        <polygon points='1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6' />
        <line x1='8' y1='2' x2='8' y2='18' />
        <line x1='16' y1='6' x2='16' y2='22' />
      </svg>
    );
  }
  if (name === 'calendar') {
    return (
      <svg
        width='22'
        height='22'
        viewBox='0 0 24 24'
        fill='none'
        stroke='currentColor'
        strokeWidth='1.9'
        aria-hidden='true'
      >
        <rect x='4' y='5' width='16' height='15' rx='2.5' />
        <path d='M4 9h16M8 3v4M16 3v4' />
      </svg>
    );
  }
  if (name === 'inspection') {
    return (
      <svg
        width='22'
        height='22'
        viewBox='0 0 24 24'
        fill='none'
        stroke='currentColor'
        strokeWidth='1.9'
        aria-hidden='true'
      >
        <path d='M5 21V5a2 2 0 012-2h7a2 2 0 012 2v16' />
        <path d='M16 10h3a2 2 0 012 2v9' />
        <path d='M3 21h18' />
        <path d='M9 7h2M9 11h2M9 15h2' />
      </svg>
    );
  }
  if (name === 'more') {
    return (
      <svg
        width='22'
        height='22'
        viewBox='0 0 24 24'
        fill='none'
        stroke='currentColor'
        strokeWidth='1.9'
        strokeLinecap='round'
        aria-hidden='true'
      >
        <circle cx='5.5' cy='12' r='1' />
        <circle cx='12' cy='12' r='1' />
        <circle cx='18.5' cy='12' r='1' />
      </svg>
    );
  }
  return null;
}

export function MobileBottomNav({
  className,
  device = 'mobile',
}: MobileBottomNavProps) {
  const location = useLocation();
  const isHomeSurface = location.pathname === buildDeviceRootPath(device);
  const navigationItems = getPrimaryNavigationItems(device);

  return (
    <nav
      aria-label='모바일 하단 내비게이션'
      className={cn(
        'slcn-mobile-bottom-nav',
        isHomeSurface && 'slcn-mobile-bottom-nav--home',
        className
      )}
    >
      <ul className='slcn-mobile-bottom-nav__list'>
        {navigationItems.map((item) => (
          <li key={item.id}>
            <NavLink
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                cn(
                  'slcn-mobile-bottom-nav__link',
                  isActive && 'slcn-mobile-bottom-nav__link--active'
                )
              }
            >
              <span className='slcn-mobile-bottom-nav__icon'>
                <NavIcon name={item.icon} />
              </span>
              <span className='slcn-mobile-bottom-nav__label'>
                {item.label}
              </span>
            </NavLink>
          </li>
        ))}
        <NavigationMoreMenu device={device} variant='mobile'>
          <span className='slcn-mobile-bottom-nav__icon'>
            <NavIcon name='more' />
          </span>
          <span className='slcn-mobile-bottom-nav__label'>
            {MORE_NAVIGATION_LABEL}
          </span>
        </NavigationMoreMenu>
      </ul>
    </nav>
  );
}
