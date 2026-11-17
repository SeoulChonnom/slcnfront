/**
 * The `*` after a required field's label (DESIGN.md 8.15). Every form renders
 * it through this one component so the colour is the same everywhere. The
 * mark is decorative: the control itself carries `required` / `aria-required`
 * for assistive technology.
 */
export function RequiredMark() {
  return (
    <span className='slcn-required-mark' aria-hidden='true'>
      {' '}
      *
    </span>
  );
}
