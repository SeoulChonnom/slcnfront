import { describe, expect, it } from 'vitest';
import {
  getChipTextColor,
  getContrastRatio,
  MIN_TEXT_CONTRAST,
  parseHexColor,
} from '@/domains/calendar/utils/calendar-chip-color';

describe('parseHexColor', () => {
  it('parses 3 and 6 digit hex and rejects everything else', () => {
    expect(parseHexColor('#fff')).toEqual([255, 255, 255]);
    expect(parseHexColor('#fe9fc8')).toEqual([254, 159, 200]);
    expect(parseHexColor('rgb(0,0,0)')).toBeNull();
    expect(parseHexColor('var(--x)')).toBeNull();
  });
});

describe('getChipTextColor', () => {
  it('uses ink on a light pink background', () => {
    const text = getChipTextColor('#fe9fc8', '#ffffff');

    expect(text).toBe('#1b1b1b');
    expect(getContrastRatio(text as string, '#fe9fc8')).toBeGreaterThanOrEqual(
      MIN_TEXT_CONTRAST
    );
  });

  it('uses white on a saturated blue background', () => {
    const text = getChipTextColor('#1a73e8', '#111111');

    expect(text).toBe('#ffffff');
    expect(getContrastRatio(text as string, '#1a73e8')).toBeGreaterThanOrEqual(
      MIN_TEXT_CONTRAST
    );
  });

  it('returns the calendar text colour when neither candidate reaches 4.5:1', () => {
    // Mid-grey: ink and white both fall under 4.5:1 here.
    const background = '#7c7c7c';

    expect(getContrastRatio('#1b1b1b', background)).toBeLessThan(
      MIN_TEXT_CONTRAST
    );
    expect(getContrastRatio('#ffffff', background)).toBeLessThan(
      MIN_TEXT_CONTRAST
    );

    const text = getChipTextColor(background, '#abcdef');

    expect(text).toBe('#abcdef');
  });

  it('falls back to the calendar text colour for non-hex backgrounds', () => {
    expect(getChipTextColor('var(--color-primary)', '#123456')).toBe('#123456');
    expect(getChipTextColor('var(--color-primary)')).toBeUndefined();
  });
});
