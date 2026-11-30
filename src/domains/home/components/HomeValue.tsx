type HomeValueProps = {
  /** Muted label before the numeral, e.g. "만난 지". */
  prefix?: string;
  value: number;
  /** Muted unit after the numeral, e.g. "일째". */
  unit: string;
};

/**
 * DESIGN.md 4 "The Value Leads Rule": a count is a value with a label, so the
 * numeral leads in the Primary text tier one ramp step above its unit. The
 * text content still reads as one sentence.
 */
export function HomeValue({ prefix, value, unit }: HomeValueProps) {
  return (
    <p className='slcn-home__value'>
      {prefix ? `${prefix} ` : null}
      <strong className='slcn-home__value-num slcn-num'>{value}</strong>
      {unit}
    </p>
  );
}
