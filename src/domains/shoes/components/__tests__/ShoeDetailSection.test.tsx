import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ShoeDetailHero } from '@/domains/shoes/components/ShoeDetailHero';
import { ShoeDetailSection } from '@/domains/shoes/components/ShoeDetailSection';
import { getShoesCatalog } from '@/domains/shoes/data/shoes-data';
import { renderWithProviders } from '@/test/helpers/render';

describe('ShoeDetailSection', () => {
  it('renders a valid shoe detail immediately', () => {
    renderWithProviders(
      <ShoeDetailSection device='main' brandSlug='nike' shoesSlug='v2k' />
    );

    expect(screen.getByRole('heading', { name: 'V2K 런' })).toBeTruthy();
    expect(screen.queryByText('정보를 불러오는 중입니다.')).toBeNull();
  });

  it('shows the fallback for an unknown slug pair', () => {
    renderWithProviders(
      <ShoeDetailSection device='main' brandSlug='nike' shoesSlug='missing' />
    );

    expect(screen.getByText('찾는 신발이 없어요.')).toBeTruthy();
  });

  it('drops the photo-click notice and shows one h1', () => {
    const { container } = renderWithProviders(
      <ShoeDetailSection device='main' brandSlug='nike' shoesSlug='v2k' />
    );

    expect(screen.queryByText(/사진을 클릭/)).toBeNull();
    expect(container.querySelectorAll('h1')).toHaveLength(1);
  });

  it('shows no purchase button while a shoe has no purchase link', () => {
    renderWithProviders(
      <ShoeDetailSection device='main' brandSlug='nike' shoesSlug='v2k' />
    );

    expect(screen.queryByRole('link', { name: /구매하러 가기/ })).toBeNull();
  });
});

describe('ShoeDetailHero purchase action', () => {
  it('renders the purchase link as a Primary button opening in a new tab', () => {
    const brand = getShoesCatalog()[1];
    const shoe = brand?.shoes[1];

    if (!brand || !shoe) {
      throw new Error('Expected a shoe fixture to exist.');
    }

    renderWithProviders(
      <ShoeDetailHero
        brand={brand}
        shoe={{ ...shoe, purchaseUrl: 'https://example.com/buy' }}
      />
    );

    const action = screen.getByRole('link', { name: /구매하러 가기/ });

    expect(action.getAttribute('href')).toBe('https://example.com/buy');
    expect(action.getAttribute('target')).toBe('_blank');
    expect(action.getAttribute('data-variant')).toBe('primary');
    expect(action.classList.contains('slcn-button')).toBe(true);
  });
});
