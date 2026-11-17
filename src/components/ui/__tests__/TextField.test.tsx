import { screen } from '@testing-library/react';
import { TextareaField, TextField } from '@/components/ui/TextField';
import { renderWithProviders } from '@/test/helpers/render';

describe('TextField', () => {
  it('connects the label to the input and exposes required state', () => {
    renderWithProviders(
      <TextField
        label='아이디'
        name='userName'
        required
        hint='아이디를 입력하세요.'
      />
    );

    const input = screen.getByLabelText(/아이디/) as HTMLInputElement;

    expect(input.required).toBe(true);
    expect(input.getAttribute('aria-describedby')).toContain('-hint');
    expect(screen.getByText('아이디를 입력하세요.')).toBeTruthy();
  });

  it('renders an error message and marks the field invalid', () => {
    renderWithProviders(
      <TextField label='비밀번호' error='비밀번호를 입력해 주세요.' />
    );

    const input = screen.getByLabelText('비밀번호') as HTMLInputElement;

    expect(input.getAttribute('aria-invalid')).toBe('true');
    expect(screen.getByText('비밀번호를 입력해 주세요.')).toBeTruthy();
  });

  it('opens a textarea at memo height unless it is a list of points', () => {
    renderWithProviders(
      <>
        <TextareaField label='메모' />
        <TextareaField label='장점' lines='list' />
      </>
    );

    expect(screen.getByLabelText('메모').getAttribute('data-lines')).toBeNull();
    expect(screen.getByLabelText('장점').getAttribute('data-lines')).toBe(
      'list'
    );
  });
});
