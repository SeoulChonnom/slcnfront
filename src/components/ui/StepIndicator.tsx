import { cn } from '@/lib/utils/cn';

type StepIndicatorStep<Id extends string | number> = {
  id: Id;
  label: string;
  /** Only meaningful when `onSelect` is set: a step that cannot be reached yet. */
  disabled?: boolean;
};

type StepIndicatorProps<Id extends string | number> = {
  /** Accessible name of the whole list, e.g. "나들이 등록 단계". */
  label: string;
  steps: readonly StepIndicatorStep<Id>[];
  currentId: Id;
  /**
   * Set only when the steps are freely navigable. Without it the indicator is
   * a progress display and renders no buttons.
   */
  onSelect?: (id: Id) => void;
  className?: string;
};

type StepState = 'complete' | 'current' | 'upcoming';

const STEP_STATE_LABEL: Record<StepState, string> = {
  complete: '완료',
  current: '진행 중',
  upcoming: '예정',
};

function StepBadge({ state, number }: { state: StepState; number: number }) {
  return (
    <span className='slcn-step-indicator__badge' aria-hidden='true'>
      {state === 'complete' ? (
        <svg
          viewBox='0 0 16 16'
          width='14'
          height='14'
          focusable='false'
          aria-hidden='true'
        >
          <path
            d='M3.5 8.5l3 3 6-6.5'
            fill='none'
            stroke='currentColor'
            strokeWidth='2'
            strokeLinecap='round'
            strokeLinejoin='round'
          />
        </svg>
      ) : (
        number
      )}
    </span>
  );
}

/** One step indicator for every multi-step form (DESIGN.md 8.15). */
export function StepIndicator<Id extends string | number>({
  label,
  steps,
  currentId,
  onSelect,
  className,
}: StepIndicatorProps<Id>) {
  const currentIndex = steps.findIndex((step) => step.id === currentId);

  return (
    <ol className={cn('slcn-step-indicator', className)} aria-label={label}>
      {steps.map((step, index) => {
        const state: StepState =
          index < currentIndex
            ? 'complete'
            : index === currentIndex
              ? 'current'
              : 'upcoming';
        const content = (
          <>
            <StepBadge state={state} number={index + 1} />
            <span className='slcn-step-indicator__label'>{step.label}</span>
          </>
        );

        return (
          <li key={step.id} data-state={state}>
            {onSelect ? (
              <button
                type='button'
                className='slcn-step-indicator__item'
                aria-current={state === 'current' ? 'step' : undefined}
                disabled={step.disabled}
                onClick={() => onSelect(step.id)}
              >
                {content}
              </button>
            ) : (
              <span
                className='slcn-step-indicator__item'
                aria-current={state === 'current' ? 'step' : undefined}
              >
                {content}
                <span className='slcn-visually-hidden'>
                  {' '}
                  {STEP_STATE_LABEL[state]}
                </span>
              </span>
            )}
          </li>
        );
      })}
    </ol>
  );
}
