import type { ReactNode } from 'react';
import { cn } from '@/lib/utils/cn';

type FormActionBarProps = {
  /**
   * An explanation or save-state sentence. It gets its own line above the
   * buttons so it never squeezes them.
   */
  status?: ReactNode;
  /** Leading cluster: Ghost cancel / back / exit, or the Danger-quiet delete. */
  start?: ReactNode;
  /** Trailing cluster: secondary save, then the single Primary. */
  children: ReactNode;
  /** Pins the bar to the viewport bottom while its form scrolls (DESIGN.md 8.15). */
  isSticky?: boolean;
  className?: string;
};

/** One action bar for every authoring screen (DESIGN.md 8.15). */
export function FormActionBar({
  status,
  start,
  children,
  isSticky = false,
  className,
}: FormActionBarProps) {
  return (
    <div
      className={cn('slcn-form-action-bar', className)}
      data-sticky={isSticky || undefined}
    >
      {status ? (
        <p className='slcn-form-action-bar__status' role='status'>
          {status}
        </p>
      ) : null}
      <div className='slcn-form-action-bar__row'>
        {start ? (
          <div className='slcn-form-action-bar__start'>{start}</div>
        ) : null}
        <div className='slcn-form-action-bar__end'>{children}</div>
      </div>
    </div>
  );
}
