import {
  type KeyboardEvent,
  type ReactNode,
  useEffect,
  useId,
  useRef,
  useState,
} from 'react';
import { Link, useLocation } from 'react-router-dom';
import type { DeviceType } from '@/app/router/route-constants';
import {
  getMoreNavigationItems,
  isMoreItemCurrent,
  isMoreSectionCurrent,
  MORE_NAVIGATION_LABEL,
} from '@/components/layout/navigation-items';
import { cn } from '@/lib/utils/cn';

type NavigationMoreMenuProps = {
  device: DeviceType;
  /** Selects the desktop dropdown or the mobile menu that opens upward. */
  variant: 'desktop' | 'mobile';
  /** Content of the trigger button; its accessible name is always the label. */
  children: ReactNode;
};

function moveFocusInMenu(event: KeyboardEvent<HTMLElement>) {
  const items = Array.from(
    event.currentTarget.querySelectorAll<HTMLElement>('[role="menuitem"]')
  );
  const currentIndex = items.indexOf(document.activeElement as HTMLElement);
  let nextIndex: number | null = null;

  if (event.key === 'ArrowDown') {
    nextIndex = (currentIndex + 1) % items.length;
  } else if (event.key === 'ArrowUp') {
    nextIndex = (currentIndex - 1 + items.length) % items.length;
  } else if (event.key === 'Home') {
    nextIndex = 0;
  } else if (event.key === 'End') {
    nextIndex = items.length - 1;
  }

  if (nextIndex !== null && items[nextIndex]) {
    event.preventDefault();
    items[nextIndex].focus();
  }
}

/** The "더보기" control: a trigger button plus a menu of the More destinations. */
export function NavigationMoreMenu({
  device,
  variant,
  children,
}: NavigationMoreMenuProps) {
  const menuId = useId();
  const { pathname } = useLocation();
  const containerRef = useRef<HTMLLIElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const isCurrent = isMoreSectionCurrent(pathname, device);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    menuRef.current?.querySelector<HTMLElement>('[role="menuitem"]')?.focus();

    function closeOnOutsidePointer(event: PointerEvent) {
      if (
        event.target instanceof Node &&
        !containerRef.current?.contains(event.target)
      ) {
        setIsOpen(false);
      }
    }

    function closeOnEscape(event: globalThis.KeyboardEvent) {
      if (event.key !== 'Escape') {
        return;
      }

      event.preventDefault();
      setIsOpen(false);
      triggerRef.current?.focus();
    }

    document.addEventListener('pointerdown', closeOnOutsidePointer);
    document.addEventListener('keydown', closeOnEscape);

    return () => {
      document.removeEventListener('pointerdown', closeOnOutsidePointer);
      document.removeEventListener('keydown', closeOnEscape);
    };
  }, [isOpen]);

  return (
    <li
      ref={containerRef}
      className={cn('slcn-nav-more', `slcn-nav-more--${variant}`)}
    >
      <button
        ref={triggerRef}
        type='button'
        className={cn(
          'slcn-nav-more__trigger',
          isCurrent && 'slcn-nav-more__trigger--active'
        )}
        aria-label={MORE_NAVIGATION_LABEL}
        aria-haspopup='menu'
        aria-expanded={isOpen}
        aria-controls={isOpen ? menuId : undefined}
        data-current={isCurrent ? 'true' : undefined}
        onClick={() => setIsOpen((open) => !open)}
      >
        {children}
      </button>

      {isOpen ? (
        <div
          id={menuId}
          ref={menuRef}
          className='slcn-nav-more__menu'
          role='menu'
          aria-label={MORE_NAVIGATION_LABEL}
          onKeyDown={moveFocusInMenu}
        >
          {getMoreNavigationItems(device).map((item) => (
            <Link
              key={item.id}
              to={item.to}
              role='menuitem'
              className='slcn-nav-more__item'
              aria-current={
                isMoreItemCurrent(item, pathname, device) ? 'page' : undefined
              }
              onClick={() => setIsOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </div>
      ) : null}
    </li>
  );
}
