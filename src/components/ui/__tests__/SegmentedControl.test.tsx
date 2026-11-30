import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { SegmentedControl } from '@/components/ui/SegmentedControl';

const OPTIONS = [
  { label: '월', value: 'month' },
  { label: '주', value: 'week' },
];

describe('SegmentedControl', () => {
  it('marks only the active option as active and selected', () => {
    render(
      <SegmentedControl value='week' options={OPTIONS} onChange={vi.fn()} />
    );

    const active = screen.getByRole('tab', { name: '주' });
    const inactive = screen.getByRole('tab', { name: '월' });

    expect(active.getAttribute('aria-selected')).toBe('true');
    expect(active.getAttribute('data-active')).toBe('true');
    expect(inactive.getAttribute('aria-selected')).toBe('false');
    expect(inactive.getAttribute('data-active')).toBe('false');
  });

  it('shares one set of classes so every use looks the same', () => {
    render(
      <SegmentedControl
        value='month'
        options={OPTIONS}
        onChange={vi.fn()}
        className='extra'
      />
    );

    const group = screen.getByRole('tablist');

    expect(group.classList.contains('slcn-segmented-control')).toBe(true);
    expect(group.classList.contains('extra')).toBe(true);
    for (const tab of screen.getAllByRole('tab')) {
      expect(tab.classList.contains('slcn-segmented-control__button')).toBe(
        true
      );
    }
  });

  it('reports the chosen value', async () => {
    const onChange = vi.fn();
    const user = userEvent.setup();

    render(
      <SegmentedControl value='month' options={OPTIONS} onChange={onChange} />
    );
    await user.click(screen.getByRole('tab', { name: '주' }));

    expect(onChange).toHaveBeenCalledWith('week');
  });
});
