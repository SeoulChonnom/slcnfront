import {
  ConIcon,
  ProIcon,
} from '@/domains/inspection/components/area-detail/icons';

type VisitProsConsProps = {
  pros: string | null;
  cons: string | null;
};

/**
 * screen_design.md §5.2: pros/cons are free text with no separate Entity
 * (§28) — split into lines here rather than a colored card grid, one line
 * per bullet, blank lines dropped.
 */
function splitLines(value: string | null): string[] {
  if (!value) {
    return [];
  }
  return value
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);
}

export function VisitProsCons({ pros, cons }: VisitProsConsProps) {
  const proLines = splitLines(pros);
  const conLines = splitLines(cons);

  if (proLines.length === 0 && conLines.length === 0) {
    return null;
  }

  // A side with nothing written is left out, not filled with a sentence
  // saying so (DESIGN.md §8.16, The Absent Value Rule).
  const groups = [
    { kind: 'pro', label: '장점', icon: <ProIcon />, lines: proLines },
    { kind: 'con', label: '단점', icon: <ConIcon />, lines: conLines },
  ].filter((group) => group.lines.length > 0);

  return (
    <dl
      className='slcn-inspection-area-detail-proscons'
      data-columns={groups.length}
    >
      {groups.map((group) => (
        <div
          key={group.kind}
          className='slcn-inspection-area-detail-proscons__group'
        >
          <dt
            className='slcn-inspection-area-detail-proscons__label'
            data-kind={group.kind}
          >
            {group.icon} {group.label}
          </dt>
          <dd>
            <ul>
              {group.lines.map((line, index) => (
                <li key={`${group.kind}-${index}`}>{line}</li>
              ))}
            </ul>
          </dd>
        </div>
      ))}
    </dl>
  );
}
