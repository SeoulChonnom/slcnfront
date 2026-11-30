import { fireEvent, screen } from '@testing-library/react';
import { TripDetailSection } from '@/domains/trip/components/TripDetailSection';
import type { FileAsset } from '@/domains/trip/types';
import { renderWithProviders } from '@/test/helpers/render';

function fileAsset(overrides: Partial<FileAsset> = {}): FileAsset {
  return {
    fileId: 'file-1',
    type: 'map',
    originalFilename: 'map.png',
    filename: 'map.png',
    path: '/files/map.png',
    mimeType: 'image/png',
    size: 1024,
    ...overrides,
  };
}

describe('TripDetailSection', () => {
  it('renders a single map without a switcher', () => {
    renderWithProviders(
      <TripDetailSection
        tripDetail={{
          id: 'trip-1',
          date: '20991231',
          type: 'AYO',
          name: '연말 나들이',
          logo: fileAsset({ fileId: 'logo-1', filename: 'logo.png' }),
          firstMap: fileAsset({ fileId: 'map-1', filename: 'map1.png' }),
          secondMap: null,
          nextButtonText: '',
          previousButtonText: '',
          driveUrl: 'https://drive.google.com/x',
        }}
      />
    );

    expect(
      screen.getByRole('heading', { level: 1, name: '연말 나들이' })
    ).toBeTruthy();
    expect(screen.getByText('2099.12.31').getAttribute('datetime')).toBe(
      '2099-12-31'
    );
    expect(screen.getByRole('img', { name: '연말 나들이 지도' })).toBeTruthy();
    expect(screen.queryByRole('tab', { name: '첫 번째 지도' })).toBeNull();
    expect(screen.getByRole('button', { name: '드라이브 링크' })).toBeTruthy();
  });

  it('supports multi-map switching and drive CTA', async () => {
    const openSpy = vi.spyOn(window, 'open').mockImplementation(() => null);
    const { user } = renderWithProviders(
      <TripDetailSection
        tripDetail={{
          id: 'trip-1',
          date: '20991231',
          type: 'AYO',
          name: '연말 나들이',
          logo: fileAsset({ fileId: 'logo-1', filename: 'logo.png' }),
          firstMap: fileAsset({ fileId: 'map-1', filename: 'map1.png' }),
          secondMap: fileAsset({ fileId: 'map-2', filename: 'map2.png' }),
          nextButtonText: '1차 경로',
          previousButtonText: '2차 경로',
          driveUrl: 'https://drive.google.com/x',
        }}
      />
    );

    expect(screen.getByRole('tab', { name: '1차 경로' })).toBeTruthy();
    expect(screen.getByRole('tab', { name: '2차 경로' })).toBeTruthy();

    const firstMap = screen.getByRole('region', { name: '첫 번째 지도 보기' });
    await user.click(screen.getByRole('button', { name: '원본 크기로 보기' }));
    expect(firstMap.tabIndex).toBe(0);
    await user.click(screen.getByRole('button', { name: '화면에 맞추기' }));
    expect(firstMap.hasAttribute('tabindex')).toBe(false);
    await user.click(screen.getByRole('button', { name: '원본 크기로 보기' }));
    await user.click(screen.getByRole('tab', { name: '2차 경로' }));
    expect(
      screen.getByRole('button', { name: '원본 크기로 보기' })
    ).toBeTruthy();
    expect(
      screen
        .getByRole('region', { name: '두 번째 지도 보기' })
        .hasAttribute('tabindex')
    ).toBe(false);
    await user.click(screen.getByRole('button', { name: '드라이브 링크' }));

    expect(
      screen
        .getByRole('img', { name: '연말 나들이 두 번째 지도' })
        .getAttribute('src')
    ).toBe('http://localhost:8080/api/assets/files/map-2');
    expect(openSpy).toHaveBeenCalledWith(
      'https://drive.google.com/x',
      '_blank',
      'noopener,noreferrer'
    );
  });

  it('retries a map image that failed to load', async () => {
    const { user } = renderWithProviders(
      <TripDetailSection
        tripDetail={{
          id: 'trip-1',
          date: '20991231',
          type: 'AYO',
          name: '연말 나들이',
          logo: fileAsset({ fileId: 'logo-1', filename: 'logo.png' }),
          firstMap: fileAsset({ fileId: 'map-1', filename: 'map1.png' }),
          secondMap: null,
          nextButtonText: '',
          previousButtonText: '',
          driveUrl: 'https://drive.google.com/x',
        }}
      />
    );

    fireEvent.error(screen.getByRole('img', { name: '연말 나들이 지도' }));

    expect(
      screen.getByRole('heading', {
        level: 2,
        name: '지도를 불러오지 못했어요.',
      })
    ).toBeTruthy();
    expect(
      screen.queryByRole('button', { name: '원본 크기로 보기' })
    ).toBeNull();
    await user.click(screen.getByRole('button', { name: '다시 시도' }));
    expect(screen.getByRole('img', { name: '연말 나들이 지도' })).toBeTruthy();
  });
});
