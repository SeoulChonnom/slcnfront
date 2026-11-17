import { Link } from 'react-router-dom';
import type { DeviceType } from '@/app/router/route-constants';
import { Card } from '@/components/ui/Card';
import type { ShoeBrand, ShoeItem } from '@/domains/shoes/types';
import { buildDeviceShoeDetailPath } from '@/lib/routing/route-builders';

type ShoeCardProps = {
  device: DeviceType;
  brand: ShoeBrand;
  shoe: ShoeItem;
};

export function ShoeCard({ device, brand, shoe }: ShoeCardProps) {
  return (
    <Link
      className='slcn-shoe-card-link'
      to={buildDeviceShoeDetailPath(device, brand.brandId, shoe.shoesId)}
      aria-label={`${shoe.name} 상세 보기`}
    >
      <Card className='slcn-shoe-card' tone='default'>
        <div className='slcn-shoe-card__media'>
          <img
            src={shoe.imageUrl}
            alt={shoe.name}
            className='slcn-shoe-card__image'
            loading='lazy'
            decoding='async'
          />
        </div>
        <div className='slcn-shoe-card__body'>
          <h3 className='slcn-shoe-card__name display-type'>{shoe.name}</h3>
          <p className='slcn-shoe-card__desc'>{shoe.desc}</p>
        </div>
        <div className='slcn-shoe-card__footer'>
          <span className='slcn-shoe-card__price'>{shoe.price}</span>
        </div>
      </Card>
    </Link>
  );
}
