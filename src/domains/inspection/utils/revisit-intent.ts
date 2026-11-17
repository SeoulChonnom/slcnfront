import type { RevisitIntent } from '@/domains/inspection/types';

// ── Revisit intent: the single source of wording ─────────────────────────────
//
// The same state used to be "다시 임장하고 싶음" in the list filter, "살고싶어"
// in the form and "조금 더 고민" on badges (DESIGN.md §8.16, Status). The form's
// wording is canonical because it is what the user chose when entering it.
// Filter chips, form options, badges and summaries all read from this file.
//
// `NO` must never use error red; the meaning is carried by icon + label
// together, never by colour alone (screen_design.md §4.1).

export type RevisitIntentMeta = {
  label: string;
  /** Decorative glyph — only ever shown next to `label`, never on its own. */
  icon: string;
  colorVar: string;
};

export const REVISIT_INTENT_META: Record<RevisitIntent, RevisitIntentMeta> = {
  YES: { label: '살고싶어', icon: '✓', colorVar: 'var(--color-success)' },
  MAYBE: { label: '고민', icon: '!', colorVar: 'var(--color-warning)' },
  NO: { label: '안살아', icon: '⊘', colorVar: 'var(--color-body-muted)' },
};

/** Label for an unset intent — a filter bucket, never shown as a value on a row. */
export const REVISIT_INTENT_UNDECIDED_LABEL = '미정';

/** Display order everywhere the three values are listed. */
export const REVISIT_INTENT_ORDER: RevisitIntent[] = ['YES', 'MAYBE', 'NO'];

/** Radio options for the visit form, derived from the same map. */
export const REVISIT_INTENT_OPTIONS: { label: string; value: RevisitIntent }[] =
  REVISIT_INTENT_ORDER.map((value) => ({
    value,
    label: REVISIT_INTENT_META[value].label,
  }));
