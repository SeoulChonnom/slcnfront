import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { LoginPage } from '@/pages/shared/LoginPage';
import { renderWithMinimalProviders } from '@/test/helpers/render';

function renderLogin(device: 'main' | 'mobile' = 'main') {
  return renderWithMinimalProviders(<LoginPage device={device} />, {
    route: `/${device}/login`,
  });
}

function getInputs() {
  return {
    userNameInput: screen.getByLabelText(/아이디/, {
      selector: 'input',
    }) as HTMLInputElement,
    passwordInput: screen.getByLabelText(/비밀번호/, {
      selector: 'input',
    }) as HTMLInputElement,
  };
}

describe('LoginPage structure', () => {
  it('has exactly one h1 naming the screen', () => {
    const { container } = renderLogin();

    expect(container.querySelectorAll('h1')).toHaveLength(1);
    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe(
      '로그인'
    );
  });

  it('marks required fields through the shared required mark', () => {
    const { container } = renderLogin();

    expect(container.querySelectorAll('.slcn-required-mark')).toHaveLength(2);
  });
});

describe('LoginPage field controls', () => {
  it('shows no clear or reveal control while the fields are empty', () => {
    renderLogin();

    expect(screen.queryByRole('button', { name: /지우기/ })).toBeNull();
    expect(
      screen.queryByRole('button', { name: /비밀번호 (보기|숨기기)/ })
    ).toBe(null);
  });

  it('shows the clear control once a field has text and removes it on clear', async () => {
    const { user } = renderLogin();
    const { userNameInput } = getInputs();

    await user.type(userNameInput, 'test-user');
    await user.click(
      screen.getByRole('button', { name: '아이디 입력값 지우기' })
    );

    expect(userNameInput.value).toBe('');
    expect(document.activeElement).toBe(userNameInput);
    expect(
      screen.queryByRole('button', { name: '아이디 입력값 지우기' })
    ).toBeNull();
  });

  it('toggles the password type with the reveal control and hides it again when emptied', async () => {
    const { user } = renderLogin();
    const { passwordInput } = getInputs();

    await user.type(passwordInput, 'test-password');
    expect(passwordInput.type).toBe('password');

    await user.click(screen.getByRole('button', { name: '비밀번호 보기' }));
    expect(passwordInput.type).toBe('text');

    await user.click(screen.getByRole('button', { name: '비밀번호 숨기기' }));
    expect(passwordInput.type).toBe('password');

    await user.click(screen.getByRole('button', { name: '비밀번호 보기' }));
    await user.click(
      screen.getByRole('button', { name: '비밀번호 입력값 지우기' })
    );

    expect(passwordInput.value).toBe('');
    expect(passwordInput.type).toBe('password');
    expect(
      screen.queryByRole('button', { name: /비밀번호 (보기|숨기기)/ })
    ).toBe(null);
  });
});

describe('LoginPage keyboard navigation', () => {
  it.each(['main', 'mobile'] as const)(
    'tabs from username to password, reveal and submit without stopping on clear buttons (%s)',
    async (device) => {
      const { user } = renderLogin(device);
      const { userNameInput, passwordInput } = getInputs();
      const submitButton = screen.getByRole('button', { name: '로그인' });

      await user.type(userNameInput, 'test-user');
      await user.type(passwordInput, 'test-password');

      userNameInput.focus();
      await user.tab();
      expect(document.activeElement).toBe(passwordInput);

      await user.tab();
      expect(document.activeElement).toBe(
        screen.getByRole('button', { name: '비밀번호 보기' })
      );

      await user.tab();
      expect(document.activeElement).toBe(submitButton);
    }
  );
});
