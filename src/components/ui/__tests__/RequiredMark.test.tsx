import { render, screen } from '@testing-library/react';
import { FileDropzone } from '@/components/ui/FileDropzone';
import { RadioGroup } from '@/components/ui/RadioGroup';
import { RequiredMark } from '@/components/ui/RequiredMark';
import { TextareaField, TextField } from '@/components/ui/TextField';

describe('RequiredMark', () => {
  it('is a decorative star carrying the shared class', () => {
    const { container } = render(<RequiredMark />);
    const mark = container.querySelector('.slcn-required-mark');

    expect(mark?.textContent?.trim()).toBe('*');
    expect(mark?.getAttribute('aria-hidden')).toBe('true');
  });

  it('is what every shared field renders for a required control', () => {
    const { container } = render(
      <>
        <TextField label='이름' required />
        <TextareaField label='메모' required />
        <FileDropzone label='사진' required />
        <RadioGroup
          name='kind'
          label='유형'
          required
          options={[{ label: '하나', value: 'a' }]}
        />
      </>
    );

    expect(container.querySelectorAll('.slcn-required-mark')).toHaveLength(4);
    expect(
      container.querySelectorAll('[aria-hidden="true"]').length
    ).toBeGreaterThanOrEqual(4);
    expect(screen.getByLabelText(/이름/).hasAttribute('required')).toBe(true);
  });
});
