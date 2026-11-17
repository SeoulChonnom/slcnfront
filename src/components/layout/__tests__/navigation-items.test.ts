import { getNavigationDestinations } from '@/components/layout/navigation-items';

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
