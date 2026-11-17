import { type InputHTMLAttributes, useId, useRef } from 'react';
import { cn } from '@/lib/utils/cn';

export type SearchFieldProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'type' | 'value' | 'onChange' | 'aria-label'
> & {
  /** Accessible name. Rendered visually hidden: the placeholder is the hint. */
  label: string;
  value: string;
  onChange: (value: string) => void;
  /** Accessible name of the clear control, which only exists while `value` is set. */
  clearLabel?: string;
};

/**
 * The one search field (DESIGN.md 8.7): a pill with a leading magnifier and a
 * clear control that appears only when there is text to clear.
 */
export function SearchField({
  label,
  value,
  onChange,
  clearLabel = '검색 초기화',
  id,
  className,
  ...props
}: SearchFieldProps) {
  const fallbackId = useId();
  const inputId = id ?? fallbackId;
  const inputRef = useRef<HTMLInputElement>(null);
  const isFilled = value.length > 0;

  function handleClear() {
    onChange('');
    inputRef.current?.focus();
  }

  return (
    <div
      className={cn('slcn-search-field', className)}
      data-filled={isFilled ? 'true' : undefined}
    >
      <label htmlFor={inputId} className='slcn-visually-hidden'>
        {label}
      </label>
      <svg
        className='slcn-search-field__icon'
        viewBox='0 0 24 24'
        fill='none'
        stroke='currentColor'
        strokeWidth='2'
        strokeLinecap='round'
        aria-hidden='true'
      >
        <circle cx='11' cy='11' r='7' />
        <path d='M20 20l-3.2-3.2' />
      </svg>
      <input
        {...props}
        ref={inputRef}
        id={inputId}
        type='search'
        className='slcn-search-field__input'
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
      {isFilled ? (
        <button
          type='button'
          className='slcn-search-field__clear'
          aria-label={clearLabel}
          onClick={handleClear}
        >
          <svg
            viewBox='0 0 24 24'
            fill='none'
            stroke='currentColor'
            strokeWidth='2'
            strokeLinecap='round'
            aria-hidden='true'
          >
            <path d='M6 6l12 12' />
            <path d='M18 6L6 18' />
          </svg>
        </button>
      ) : null}
    </div>
  );
}
