import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { TravelImage } from '@/domains/travel/components/TravelImage';
import type { TravelPhoto } from '@/domains/travel/types';
import { buildOptionalAssetImageUrl } from '@/lib/api/asset-url';

type TravelPhotoGalleryProps = {
  photos: TravelPhoto[];
  title: string;
  compact?: boolean;
};

export function TravelPhotoGallery({
  photos,
  title,
  compact = false,
}: TravelPhotoGalleryProps) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const index = photos.findIndex((photo) => photo.id === selectedId);
  const selected = photos[index];

  function step(offset: number) {
    setSelectedId(photos[(index + offset + photos.length) % photos.length].id);
  }

  return (
    <>
      <ul
        className={
          compact ? 'slcn-travel-place__photos' : 'slcn-travel-album__grid'
        }
      >
        {photos.map((photo, position) => (
          <li key={photo.id}>
            <button
              type='button'
              className='slcn-travel-photo-button slcn-travel-thumb'
              aria-label={`${photo.caption?.trim() || `사진 ${position + 1}`} 크게 보기`}
              aria-haspopup='dialog'
              onClick={() => setSelectedId(photo.id)}
            >
              <TravelImage
                src={buildOptionalAssetImageUrl(
                  photo.photoFileId,
                  'home-thumb'
                )}
                alt=''
                className='slcn-travel-thumb-img'
                loading='lazy'
              />
            </button>
          </li>
        ))}
      </ul>
      <Modal
        isOpen={Boolean(selected)}
        title={title}
        titleVariant='heading'
        align='left'
        className='slcn-travel-photo-viewer'
        onClose={() => setSelectedId(null)}
        onKeyDown={(event) => {
          if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
            event.preventDefault();
            step(event.key === 'ArrowRight' ? 1 : -1);
          }
        }}
      >
        {selected ? (
          <figure className='slcn-travel-photo-viewer__figure'>
            <div className='slcn-travel-photo-viewer__stage'>
              <TravelImage
                src={buildOptionalAssetImageUrl(selected.photoFileId)}
                alt={selected.caption?.trim() || `${title} 사진 ${index + 1}`}
                className='slcn-travel-photo-viewer__image'
                fallback={
                  <p>
                    사진을 불러오지 못했어요.
                    <span className='slcn-visually-hidden'>
                      {selected.caption}
                    </span>
                  </p>
                }
              />
            </div>
            <figcaption
              className='slcn-travel-photo-viewer__info'
              aria-live='polite'
              aria-atomic='true'
            >
              <span className='slcn-visually-hidden'>
                사진 {photos.length}장 중 {index + 1}번째
              </span>
              <span
                className='slcn-travel-photo-viewer__count'
                aria-hidden='true'
              >
                {index + 1} / {photos.length}
              </span>
              {selected.caption ? (
                <span aria-hidden='true'>{selected.caption}</span>
              ) : null}
            </figcaption>
          </figure>
        ) : null}
        {photos.length > 1 ? (
          <div className='slcn-travel-photo-viewer__actions'>
            <Button variant='secondary' onClick={() => step(-1)}>
              이전 사진
            </Button>
            <Button variant='secondary' onClick={() => step(1)}>
              다음 사진
            </Button>
          </div>
        ) : null}
      </Modal>
    </>
  );
}
