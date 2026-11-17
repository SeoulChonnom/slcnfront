import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { RevisitIntentMark } from '@/domains/inspection/components/RevisitIntentMark';
import type { RevisitIntent } from '@/domains/inspection/types';
import {
  REVISIT_INTENT_META,
  REVISIT_INTENT_OPTIONS,
  REVISIT_INTENT_ORDER,
  REVISIT_INTENT_UNDECIDED_LABEL,
} from '@/domains/inspection/utils/revisit-intent';

const ALL_INTENTS: RevisitIntent[] = ['YES', 'MAYBE', 'NO'];

describe('revisit intent labels', () => {
  it('has a non-empty label for every enum value, in the form wording', () => {
    expect(Object.keys(REVISIT_INTENT_META).sort()).toEqual(
      [...ALL_INTENTS].sort()
    );
    expect(REVISIT_INTENT_META.YES.label).toBe('살고싶어');
    expect(REVISIT_INTENT_META.MAYBE.label).toBe('고민');
    expect(REVISIT_INTENT_META.NO.label).toBe('안살아');
    expect(REVISIT_INTENT_UNDECIDED_LABEL).toBe('미정');
  });

  it('orders the values once for every list', () => {
    expect(REVISIT_INTENT_ORDER).toEqual(ALL_INTENTS);
  });

  it('derives the form options from the same map', () => {
    expect(REVISIT_INTENT_OPTIONS).toEqual(
      ALL_INTENTS.map((value) => ({
        value,
        label: REVISIT_INTENT_META[value].label,
      }))
    );
  });

  it('draws the badge from the same label, always with its text next to the glyph', () => {
    for (const intent of ALL_INTENTS) {
      const { container, unmount } = render(
        <RevisitIntentMark intent={intent} />
      );
      expect(screen.getByText(REVISIT_INTENT_META[intent].label)).toBeTruthy();
      // The glyph is decorative and never the only content.
      expect(container.querySelector('[aria-hidden="true"]')?.textContent).toBe(
        REVISIT_INTENT_META[intent].icon
      );
      unmount();
    }
  });

  it('draws nothing for an unset intent', () => {
    const { container } = render(<RevisitIntentMark intent={null} />);
    expect(container.textContent).toBe('');
  });
});
