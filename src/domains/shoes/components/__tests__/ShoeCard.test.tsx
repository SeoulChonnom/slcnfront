import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ShoeCard } from '@/domains/shoes/components/ShoeCard';
import { getShoesCatalog } from '@/domains/shoes/data/shoes-data';
import { renderWithProviders } from '@/test/helpers/render';

describe('ShoeCard', () => {
  it('renders shoe info and links to the device detail route', () => {
    const brand = getShoesCatalog()[1];

    if (!brand) {
      throw new Error('Expected second shoe brand fixture to exist.');
    }

    const shoe = brand.shoes[1];

    if (!shoe) {
      throw new Error('Expected second shoe fixture to exist.');
    }

    renderWithProviders(<ShoeCard device='main' brand={brand} shoe={shoe} />);

    // The brand is stated by the section heading, not repeated on the card.
    expect(screen.queryByText('나이키')).toBeNull();
    expect(screen.queryByText('상세 보기')).toBeNull();
    expect(screen.getAllByRole('link')).toHaveLength(1);
    expect(screen.getByText('V2K 런')).toBeTruthy();
    expect(
      screen
        .getByRole('link', { name: 'V2K 런 상세 보기' })
        .getAttribute('href')
    ).toBe('/main/nike/v2k');
  });
});
