import { describe, expect, it } from 'vitest';
import {
  formatPropertyLabel,
  formatPropertyTitle,
  hasPropertyUnit,
  isAbsentText,
} from '@/domains/inspection/utils/property-title';

describe('isAbsentText', () => {
  it.each([
    null,
    undefined,
    '',
    '   ',
    '\n\t',
    '없음',
    ' 없음 ',
    '-',
    '미정',
    'x',
    'X',
    '.',
  ])('treats %j as absent', (value) => {
    expect(isAbsentText(value)).toBe(true);
  });

  it.each(['101동 1203호', '없음동', '엑스', '1', '-1동'])(
    'keeps %j as a value',
    (value) => {
      expect(isAbsentText(value)).toBe(false);
    }
  );
});

describe('formatPropertyTitle — unit → building name → complex name → area name', () => {
  const full = {
    name: '101동 1203호',
    buildingName: '101동',
    complexName: '트리마제',
    areaName: '성수동',
  };

  it('uses the unit first', () => {
    expect(formatPropertyTitle(full)).toBe('101동 1203호');
  });

  it('trims the unit it returns', () => {
    expect(formatPropertyTitle({ ...full, name: '  101동 1203호 ' })).toBe(
      '101동 1203호'
    );
  });

  it('falls back to the building name when the unit is absent', () => {
    expect(formatPropertyTitle({ ...full, name: null })).toBe('101동');
  });

  it('falls back to the complex name when unit and building are absent', () => {
    expect(
      formatPropertyTitle({ ...full, name: '', buildingName: undefined })
    ).toBe('트리마제');
  });

  it('falls back to the area name when only the area is known', () => {
    expect(
      formatPropertyTitle({
        name: null,
        buildingName: null,
        complexName: '  ',
        areaName: '성수동',
      })
    ).toBe('성수동');
  });

  it.each(['없음', '-', '미정', 'x', 'X', '.', '   '])(
    'treats the stand-in %j as absent and moves down the chain',
    (standIn) => {
      expect(formatPropertyTitle({ ...full, name: standIn })).toBe('101동');
      expect(
        formatPropertyTitle({
          ...full,
          name: standIn,
          buildingName: standIn,
        })
      ).toBe('트리마제');
      expect(
        formatPropertyTitle({
          name: standIn,
          buildingName: standIn,
          complexName: standIn,
          areaName: '성수동',
        })
      ).toBe('성수동');
    }
  );

  it('never returns an empty string', () => {
    expect(formatPropertyTitle({ name: null })).toBe('매물');
    expect(formatPropertyTitle({ name: '없음', complexName: '-' })).toBe(
      '매물'
    );
  });

  it('does not alter a real value that merely contains a stand-in', () => {
    expect(formatPropertyTitle({ name: '없음동', complexName: '자이' })).toBe(
      '없음동'
    );
  });
});

describe('hasPropertyUnit', () => {
  it('is true only for a real unit', () => {
    expect(hasPropertyUnit({ name: '101동' })).toBe(true);
    expect(hasPropertyUnit({ name: '없음' })).toBe(false);
    expect(hasPropertyUnit({ name: null })).toBe(false);
  });
});

describe('formatPropertyLabel', () => {
  it('joins complex and unit when the unit is real', () => {
    expect(formatPropertyLabel({ complexName: '자이', name: '102동' })).toBe(
      '자이 · 102동'
    );
  });

  it('is just the complex name when the unit is absent or a stand-in', () => {
    expect(formatPropertyLabel({ complexName: '자이', name: null })).toBe(
      '자이'
    );
    expect(formatPropertyLabel({ complexName: '자이', name: '없음' })).toBe(
      '자이'
    );
  });
});
