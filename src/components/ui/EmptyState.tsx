import { Button, LinkButton } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { cn } from '@/lib/utils/cn';

type EmptyStateAction =
  | { label: string; to: string; onClick?: never }
  | { label: string; onClick: () => void; to?: never };

type EmptyStateProps = {
  title: string;
  description?: string;
  /** At most one action: a link to a destination or a click handler. */
  action?: EmptyStateAction;
  /** `primary` only when this is the single main action of the view. */
  actionVariant?: 'primary' | 'secondary';
  headingLevel?: 2 | 3 | 4 | 5 | 6;
  className?: string;
};

/**
 * DESIGN.md §8.9: compact, sized to its content. One heading, one sentence,
 * at most one action. The heading is body-strong so it never competes with
 * the page title; it is never an `h1`.
 */
export function EmptyState({
  title,
  description,
  action,
  actionVariant = 'primary',
  headingLevel = 3,
  className,
}: EmptyStateProps) {
  const Heading = `h${headingLevel}` as const;

  return (
    <Card blob className={cn('slcn-empty-state', className)}>
      <Heading className='slcn-empty-state__title'>{title}</Heading>
      {description ? (
        <p className='slcn-empty-state__description'>{description}</p>
      ) : null}
      {action ? (
        <div className='slcn-empty-state__action'>
          {action.to ? (
            <LinkButton to={action.to} variant={actionVariant}>
              {action.label}
            </LinkButton>
          ) : (
            <Button variant={actionVariant} onClick={action.onClick}>
              {action.label}
            </Button>
          )}
        </div>
      ) : null}
    </Card>
  );
}

type EmptyNoteProps = {
  children: string;
  className?: string;
};

/**
 * For regions too small for a card (one empty day in a list, an empty
 * sub-section of a detail card): one muted sentence, no surface.
 */
export function EmptyNote({ children, className }: EmptyNoteProps) {
  return <p className={cn('slcn-empty-note', className)}>{children}</p>;
}
