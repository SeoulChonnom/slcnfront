import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { StepIndicator } from '@/components/ui/StepIndicator';

const STEPS = [
  { id: 1, label: '기본 정보' },
  { id: 2, label: '지도 정보' },
  { id: 3, label: '퀴즈 정보' },
] as const;

describe('StepIndicator', () => {
  it('renders a progress list with complete, current and upcoming states', () => {
    render(<StepIndicator label='등록 단계' steps={STEPS} currentId={2} />);

    const items = screen.getAllByRole('listitem');

    expect(screen.getByRole('list', { name: '등록 단계' })).toBeTruthy();
    expect(items.map((item) => item.getAttribute('data-state'))).toEqual([
      'complete',
      'current',
      'upcoming',
    ]);
    expect(screen.queryAllByRole('button')).toHaveLength(0);
    expect(
      items[1]?.querySelector('[aria-current="step"]')?.textContent
    ).toContain('지도 정보');
    expect(items[0]?.textContent).toContain('완료');
  });

  it('renders buttons only when the steps are navigable, with unreachable ones disabled', async () => {
    const onSelect = vi.fn();

    render(
      <StepIndicator
        label='등록 단계'
        steps={[
          { id: 1, label: '지역' },
          { id: 2, label: '기본 정보' },
          { id: 3, label: '확인 매물', disabled: true },
        ]}
        currentId={2}
        onSelect={onSelect}
      />
    );

    const current = screen.getByRole('button', { name: '기본 정보' });
    const blocked = screen.getByRole('button', { name: '확인 매물' });

    expect(current.getAttribute('aria-current')).toBe('step');
    expect(blocked.hasAttribute('disabled')).toBe(true);

    await userEvent.click(screen.getByRole('button', { name: '지역' }));

    expect(onSelect).toHaveBeenCalledWith(1);
  });
});
