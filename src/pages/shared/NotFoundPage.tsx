import type { DeviceType } from '@/app/router/route-constants';
import { LinkButton } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { buildDeviceRootPath } from '@/lib/routing/route-builders';

type NotFoundPageProps = {
  device: DeviceType;
};

export function NotFoundPage({ device }: NotFoundPageProps) {
  const content = (
    <>
      <div>
        <h1 className='slcn-route-page__title'>페이지를 찾을 수 없어요.</h1>
        <p className='slcn-route-page__description'>
          찾으시는 화면이 없어요. SLCN 홈으로 다시 이동해 보세요.
        </p>
      </div>
      <div className='slcn-route-page__actions'>
        <LinkButton to={buildDeviceRootPath(device)}>
          홈으로 돌아가기
        </LinkButton>
      </div>
    </>
  );

  return (
    <section className='slcn-route-page'>
      {device === 'main' ? (
        // Desktop: the title sits directly on the text frame; a padded card
        // around it would indent it from the frame's left edge.
        <div className='slcn-route-page__card'>{content}</div>
      ) : (
        <Card className='slcn-route-page__card' tone='muted'>
          {content}
        </Card>
      )}
    </section>
  );
}
