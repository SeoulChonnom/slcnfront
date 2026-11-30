import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import { EmptyNote, EmptyState } from '@/components/ui/EmptyState';

describe('EmptyState', () => {
  it('renders at most one action', () => {
    render(
      <MemoryRouter>
        <EmptyState
          title='아직 없어요.'
          description='하나 만들어 보세요.'
          action={{ label: '만들기', to: '/new' }}
        />
      </MemoryRouter>
    );

    expect(screen.getAllByRole('link')).toHaveLength(1);
    expect(screen.queryAllByRole('button')).toHaveLength(0);
  });

  it('renders a click action as a button and fires it', () => {
    const onClick = vi.fn();
    render(
      <EmptyState title='결과 없음' action={{ label: '지우기', onClick }} />
    );

    fireEvent.click(screen.getByRole('button', { name: '지우기' }));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('renders without an action', () => {
    render(<EmptyState title='비어 있어요' />);

    expect(screen.queryByRole('link')).toBeNull();
    expect(screen.queryByRole('button')).toBeNull();
  });

  it('uses a heading below page level, never an h1', () => {
    render(<EmptyState title='비어 있어요' />);

    expect(screen.queryByRole('heading', { level: 1 })).toBeNull();
    const heading = screen.getByRole('heading', { name: '비어 있어요' });
    expect(heading.tagName).toBe('H3');
    // Body-sized, not a display/title class.
    expect(heading.className).not.toMatch(/display|title-lg|page-title/);
    expect(heading.className).toBe('slcn-empty-state__title');
  });

  it('EmptyNote is one plain sentence with no card or action', () => {
    render(<EmptyNote>이 날은 비어 있어요.</EmptyNote>);

    expect(screen.getByText('이 날은 비어 있어요.').tagName).toBe('P');
    expect(screen.queryByRole('link')).toBeNull();
  });
});
