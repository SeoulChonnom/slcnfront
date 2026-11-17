import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ShoesCatalogSection } from '@/domains/shoes/components/ShoesCatalogSection';
import { renderWithProviders } from '@/test/helpers/render';

describe('ShoesCatalogSection', () => {
  it('sets each brand heading as an h2 in the section-title style', () => {
    renderWithProviders(<ShoesCatalogSection device='main' />);

    const heading = screen.getByRole('heading', { level: 2, name: '나이키' });

    expect(heading.classList.contains('slcn-shoes-brand-section__title')).toBe(
      true
    );
  });

  it('renders each card as exactly one link', () => {
    const { container } = renderWithProviders(
      <ShoesCatalogSection device='main' />
    );

    for (const card of container.querySelectorAll('.slcn-shoe-card-link')) {
      expect(card.tagName).toBe('A');
      expect(card.querySelectorAll('a')).toHaveLength(0);
    }
  });
});
