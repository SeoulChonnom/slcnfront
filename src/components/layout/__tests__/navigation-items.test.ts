import {
  getDestinationForPath,
  getDestinationLabel,
  getNavigationDestinations,
} from '@/components/layout/navigation-items';

describe('navigation destinations', () => {
  it('lists one order and one name per destination for both devices', () => {
    for (const device of ['main', 'mobile'] as const) {
      expect(
        getNavigationDestinations(device).map((item) => [
          item.label,
          item.placement,
        ])
      ).toEqual([
        ['홈', 'primary'],
        ['여행', 'primary'],
        ['나들이', 'primary'],
        ['임장', 'primary'],
        ['달력', 'primary'],
        ['신발 추천', 'more'],
        ['내집찾기', 'more'],
      ]);
    }
  });
});

describe('destination lookup', () => {
  it('resolves a route to the destination it belongs to', () => {
    const cases: [string, string | undefined][] = [
      ['/mobile', '홈'],
      ['/mobile/travel/travel-1/edit', '여행'],
      ['/mobile/map/register', '나들이'],
      ['/mobile/inspection/area-1', '임장'],
      ['/mobile/calendar/week', '달력'],
      ['/mobile/shoesRecom', '신발 추천'],
      ['/mobile/nike/pegasus', '신발 추천'],
      ['/mobile/house', '내집찾기'],
      ['/mobile/profile', undefined],
      ['/mobile/profile/edit', undefined],
    ];

    for (const [pathname, label] of cases) {
      expect(getDestinationForPath(pathname, 'mobile')?.label).toBe(label);
    }
    expect(getDestinationForPath('/main/calendar', 'main')?.label).toBe('달력');
  });

  it('exposes a destination name by id', () => {
    expect(getDestinationLabel('shoes')).toBe('신발 추천');
    expect(getDestinationLabel('trip')).toBe('나들이');
  });
});
