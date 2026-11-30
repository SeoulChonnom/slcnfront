import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { SearchField } from '@/components/ui/SearchField';

function ControlledSearch({
  initial = '',
  onChange,
}: {
  initial?: string;
  onChange?: (value: string) => void;
}) {
  const [value, setValue] = useState(initial);

  return (
    <SearchField
      label='여행 검색'
      placeholder='이름으로 검색'
      value={value}
      onChange={(next) => {
        setValue(next);
        onChange?.(next);
      }}
    />
  );
}

describe('SearchField', () => {
  it('is a searchbox named by its label', () => {
    render(<SearchField label='여행 검색' value='' onChange={vi.fn()} />);

    expect(screen.getByRole('searchbox', { name: '여행 검색' })).toBeTruthy();
    expect(screen.getByLabelText('여행 검색')).toBeTruthy();
  });

  it('draws a decorative leading magnifier icon', () => {
    const { container } = render(
      <SearchField label='여행 검색' value='' onChange={vi.fn()} />
    );
    const icon = container.querySelector('.slcn-search-field__icon');

    expect(icon).toBeTruthy();
    expect(icon?.getAttribute('aria-hidden')).toBe('true');
    expect(
      container.querySelector('.slcn-search-field__input')
        ?.previousElementSibling
    ).toBe(icon);
  });

  it('shows no clear control while the field is empty', () => {
    render(<SearchField label='여행 검색' value='' onChange={vi.fn()} />);

    expect(screen.queryByRole('button', { name: '검색 초기화' })).toBeNull();
  });

  it('shows the clear control once the field has text', () => {
    render(<SearchField label='여행 검색' value='부산' onChange={vi.fn()} />);

    expect(screen.getByRole('button', { name: '검색 초기화' })).toBeTruthy();
  });

  it('reports typing through onChange as a string', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<ControlledSearch onChange={onChange} />);

    await user.type(screen.getByRole('searchbox'), '부산');

    expect(onChange).toHaveBeenLastCalledWith('부산');
  });

  it("clears with onChange(''), hides the control and refocuses the input", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<ControlledSearch initial='부산' onChange={onChange} />);

    await user.click(screen.getByRole('button', { name: '검색 초기화' }));

    expect(onChange).toHaveBeenCalledWith('');
    expect((screen.getByRole('searchbox') as HTMLInputElement).value).toBe('');
    expect(screen.queryByRole('button', { name: '검색 초기화' })).toBeNull();
    expect(document.activeElement).toBe(screen.getByRole('searchbox'));
  });

  it('lets a page name the clear control and pass input attributes through', () => {
    render(
      <SearchField
        id='area-search'
        label='임장 검색'
        clearLabel='임장 검색어 지우기'
        placeholder='지역으로 찾기'
        value='성수'
        onChange={vi.fn()}
      />
    );

    const input = screen.getByRole('searchbox', { name: '임장 검색' });

    expect(input.id).toBe('area-search');
    expect(input.getAttribute('placeholder')).toBe('지역으로 찾기');
    expect(
      screen.getByRole('button', { name: '임장 검색어 지우기' })
    ).toBeTruthy();
  });
});
