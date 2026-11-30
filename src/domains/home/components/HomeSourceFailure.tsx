import { Button } from '@/components/ui/Button';
import type { HomeSourceState } from '@/domains/home/types';

type HomeSourceFailureProps = {
  children: string;
  source: Pick<HomeSourceState<unknown>, 'retry'>;
};

export function HomeSourceFailure({
  children,
  source,
}: HomeSourceFailureProps) {
  return (
    <div className='slcn-home__source-error' role='alert'>
      <span>{children}</span>
      <Button variant='secondary' size='sm' onClick={source.retry}>
        다시 시도
      </Button>
    </div>
  );
}
