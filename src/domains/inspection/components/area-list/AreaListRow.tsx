import { Link } from 'react-router-dom';
import type { DeviceType } from '@/app/router/route-constants';
import {
  formatPlannedVisitMetaline,
  pickTopPropertyView,
} from '@/domains/inspection/components/area-list/format-area-row';
import { InterestStars } from '@/domains/inspection/components/InterestStars';
import { RevisitIntentMark } from '@/domains/inspection/components/RevisitIntentMark';
import { TagChips } from '@/domains/inspection/components/TagChips';
import { VisitPhaseBadge } from '@/domains/inspection/components/VisitPhaseBadge';
import type { InspectionArea } from '@/domains/inspection/types';
import {
  type AreaCountPart,
  buildAreaCountParts,
} from '@/domains/inspection/utils/area-summary';
import { formatVisitedAtDate } from '@/domains/inspection/utils/inspection-format';
import {
  formatPropertyTitle,
  hasPropertyUnit,
} from '@/domains/inspection/utils/property-title';
import { getVisitPhase } from '@/domains/inspection/utils/visit-phase';
import { buildAssetImageUrl } from '@/lib/api/asset-url';
import { buildDeviceInspectionAreaDetailPath } from '@/lib/routing/route-builders';

const MAX_THUMBNAILS = 2;

/**
 * "다음 임장 11.20 외 1건" → { label: "다음 임장", value: "11.20 외 1건" }.
 * The formatter's label is always the first two words.
 */
function splitPlannedVisit(phrase: string): AreaCountPart {
  const [first, second, ...rest] = phrase.split(' ');

  return { label: `${first} ${second}`, value: rest.join(' ') };
}

/**
 * Metadata that follows the name, each figure with its own label so no line
 * has to be guessed. Whatever the area does not have is left out, and a zero
 * is never listed (DESIGN.md §8.16, The Absent Value Rule).
 */
function buildMetaItems(area: InspectionArea): AreaCountPart[] {
  const counts = buildAreaCountParts(area);
  const visits = counts.find((part) => part.label === '임장');
  const others = counts.filter((part) => part.label !== '임장');
  const planned = formatPlannedVisitMetaline(area, new Date());

  return [
    visits,
    area.lastVisitedAt
      ? { label: '최근 임장', value: formatVisitedAtDate(area.lastVisitedAt) }
      : null,
    planned ? splitPlannedVisit(planned) : null,
    ...others,
  ].filter((item): item is AreaCountPart => Boolean(item));
}

function AreaThumbnails({ area }: { area: InspectionArea }) {
  if (area.totalImageCount === 0) return null;

  const shown = area.thumbnails.slice(0, MAX_THUMBNAILS);
  const overflow = area.totalImageCount - shown.length;

  return (
    <div className='slcn-inspection-area-row__thumbs'>
      {shown.map((thumb) => (
        <img
          key={thumb.id}
          className='slcn-inspection-area-row__thumb'
          src={buildAssetImageUrl(thumb.fileAssetId, 'home-thumb')}
          alt={thumb.caption ?? ''}
          loading='lazy'
        />
      ))}
      {overflow > 0 ? (
        <span className='slcn-inspection-area-row__thumbs-more'>
          사진 {overflow}장 더
        </span>
      ) : null}
    </div>
  );
}

function AreaTopProperty({ area }: { area: InspectionArea }) {
  const top = pickTopPropertyView(area);

  if (!top) return <AreaThumbnails area={area} />;

  const hasUnit = hasPropertyUnit(top);

  return (
    <div className='slcn-inspection-area-row__top'>
      <span className='slcn-inspection-area-row__top-label'>
        최고 관심 매물
      </span>
      {hasUnit ? (
        <span className='slcn-inspection-area-row__top-complex'>
          {top.complexName}
        </span>
      ) : null}
      <span className='slcn-inspection-area-row__top-name'>
        {formatPropertyTitle({ ...top, areaName: area.name })}
      </span>
      {top.interestLevel !== null ? (
        <InterestStars
          level={top.interestLevel}
          className='slcn-inspection-area-row__top-rating'
        />
      ) : null}
      <AreaThumbnails area={area} />
    </div>
  );
}

type AreaListRowProps = {
  area: InspectionArea;
  device: DeviceType;
};

export function AreaListRow({ area, device }: AreaListRowProps) {
  const latestPhase = area.latestVisit ? getVisitPhase(area.latestVisit) : null;
  const metaItems = buildMetaItems(area);
  const revisitIntent = area.latestVisit?.revisitIntent ?? null;

  return (
    <Link
      to={buildDeviceInspectionAreaDetailPath(device, area.areaId)}
      className='slcn-inspection-hairline-row slcn-inspection-area-row'
    >
      <div className='slcn-inspection-area-row__main'>
        <h2 className='slcn-inspection-area-row__name'>
          {area.name}
          {latestPhase ? (
            <VisitPhaseBadge
              phase={latestPhase}
              className='slcn-inspection-area-row__draft-badge'
            />
          ) : null}
        </h2>
        {area.description ? (
          <p className='slcn-inspection-area-row__desc'>{area.description}</p>
        ) : null}
        {revisitIntent || metaItems.length > 0 ? (
          <div className='slcn-inspection-area-row__meta'>
            <RevisitIntentMark intent={revisitIntent} variant='pill' />
            {metaItems.map((item) => (
              <span key={item.label} className='slcn-inspection-area-row__fact'>
                <span className='slcn-inspection-area-row__fact-label'>
                  {item.label}
                </span>{' '}
                <span className='slcn-inspection-area-row__fact-value'>
                  {item.value}
                </span>
              </span>
            ))}
          </div>
        ) : null}
        {area.latestVisit?.oneLineReview ? (
          <p className='slcn-inspection-area-row__quote'>
            &ldquo;{area.latestVisit.oneLineReview}&rdquo;
          </p>
        ) : null}
        <TagChips
          tags={area.latestVisit?.tags ?? []}
          className='slcn-inspection-area-row__tags'
        />
      </div>

      <AreaTopProperty area={area} />
    </Link>
  );
}
