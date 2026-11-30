import type { PropsWithChildren } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { resolvePageFrame } from '@/app/shells/page-frame';
import { DesktopHeader } from '@/components/layout/DesktopHeader';
import { Footer } from '@/components/layout/Footer';
import { cn } from '@/lib/utils/cn';

type MainDesktopShellProps = PropsWithChildren<{
  className?: string;
}>;

export function MainDesktopShell({
  children,
  className,
}: MainDesktopShellProps) {
  const { pathname } = useLocation();
  // The house finder hides the footer; it keeps the global header.
  const isHouseRoute = /^\/main\/house\/?$/.test(pathname);
  const frame = resolvePageFrame(pathname);

  return (
    <div className={cn('slcn-shell-desktop', className)}>
      <DesktopHeader device='main' />
      <main
        className='slcn-shell-desktop__main'
        data-frame={frame ?? undefined}
      >
        {children ?? <Outlet />}
      </main>
      {!isHouseRoute && <Footer showFilmLink={pathname !== '/main'} />}
    </div>
  );
}
