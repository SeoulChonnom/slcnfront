import type { DeviceType } from '@/app/router/route-constants';
import { getDestinationLabel } from '@/components/layout/navigation-items';
import { Card } from '@/components/ui/Card';
import { EmptyState } from '@/components/ui/EmptyState';
import { ShoeBrandSection } from '@/domains/shoes/components/ShoeBrandSection';
import { useShoeCatalog } from '@/domains/shoes/hooks/useShoeCatalog';

type ShoesCatalogSectionProps = {
  device: DeviceType;
};

export function ShoesCatalogSection({ device }: ShoesCatalogSectionProps) {
  const catalog = useShoeCatalog();
  const title = getDestinationLabel('shoes');
  const showIntro = true;

  return (
    <section className='slcn-shoes-catalog-page'>
      {device === 'main' ? (
        <Card className='slcn-shoes-catalog-page__intro' tone='pink' blob>
          <h1 className='slcn-shoes-catalog-page__title'>{title}</h1>
        </Card>
      ) : (
        // The mobile top bar already shows this name directly above, and the
        // intro card holds nothing else, so only the heading stays.
        <h1 className='slcn-visually-hidden'>{title}</h1>
      )}

      {catalog.length ? (
        <nav
          className='slcn-shoes-catalog-page__brand-nav'
          aria-label='브랜드 이동'
        >
          <button
            type='button'
            className='slcn-shoes-catalog-page__brand-link slcn-shoes-catalog-page__brand-link--active'
            onClick={() => {
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          >
            전체
          </button>
          {catalog.map((brand) => (
            <a
              key={brand.brandId}
              href={`#brand-${brand.brandId}`}
              className='slcn-shoes-catalog-page__brand-link'
            >
              {brand.name}
            </a>
          ))}
        </nav>
      ) : null}

      {!catalog.length ? (
        <EmptyState
          title='아직 추천할만한 신발 정보가 없어요.'
          headingLevel={2}
        />
      ) : null}

      {catalog.map((brand) => (
        <ShoeBrandSection key={brand.brandId} device={device} brand={brand} />
      ))}

      {showIntro ? (
        <div className='slcn-shoes-catalog-page__warning'>
          <svg
            width='20'
            height='20'
            viewBox='0 0 24 24'
            fill='none'
            stroke='var(--color-warning)'
            strokeWidth='2'
            className='slcn-shoes-catalog-page__warning-icon'
            aria-hidden='true'
          >
            <path d='M12 9v4M12 16.5v.5' />
            <path d='M10.3 3.9L2.4 18a2 2 0 001.7 3h15.8a2 2 0 001.7-3L13.7 3.9a2 2 0 00-3.4 0z' />
          </svg>
          <p className='slcn-shoes-catalog-page__warning-text'>
            모든 신발 가격은 정가 기준이에요. 더 저렴한 다른 사이트에서 구매하는
            것을 추천해요. 단, 가품이 많으니 유의해서 구매해 주세요!
          </p>
        </div>
      ) : null}
    </section>
  );
}
