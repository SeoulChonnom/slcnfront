import { CategoryIcon } from '@/domains/travel/components/CategoryIcon';
import { TravelPhotoGallery } from '@/domains/travel/components/TravelPhotoGallery';
import { CATEGORY_LABELS, type TravelPlace } from '@/domains/travel/types';

type TravelPlaceItemProps = {
  place: TravelPlace;
};

export function TravelPlaceItem({ place }: TravelPlaceItemProps) {
  const memo = place.description ?? place.memo;

  return (
    <li className='slcn-travel-place'>
      <span className='slcn-travel-place__icon' aria-hidden='true'>
        <CategoryIcon category={place.category} />
      </span>
      <div className='slcn-travel-place__body'>
        <div className='slcn-travel-place__head'>
          <span className='slcn-travel-place__name'>{place.name}</span>
          <span className='slcn-travel-place__category'>
            {CATEGORY_LABELS[place.category]}
          </span>
        </div>
        {memo ? <p className='slcn-travel-place__memo'>{memo}</p> : null}
        {place.photos.length > 0 ? (
          <TravelPhotoGallery
            photos={place.photos}
            title={place.name}
            compact
          />
        ) : null}
      </div>
    </li>
  );
}
