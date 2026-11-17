import { type FormEvent, useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import type { DeviceType } from '@/app/router/route-constants';
import logo from '@/assets/img/SLCN.webp';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { TextField } from '@/components/ui/TextField';
import { useLogin } from '@/domains/auth/hooks/useLogin';
import { selectAuthPhase, useAuthStore } from '@/domains/auth/store/auth-store';
import {
  resolveExternalRedirectTarget,
  resolvePostAuthRedirectTarget,
} from '@/domains/auth/utils/redirect-target';

type LoginPageProps = {
  device: DeviceType;
};

type ClearButtonProps = {
  label: string;
  onClick: () => void;
};

/** Shown only while the field has text; the glyph is small, the target is not. */
function ClearButton({ label, onClick }: ClearButtonProps) {
  return (
    <button
      type='button'
      tabIndex={-1}
      className='slcn-login-page__field-button'
      onClick={onClick}
      aria-label={label}
    >
      <svg
        width='14'
        height='14'
        viewBox='0 0 24 24'
        fill='none'
        stroke='currentColor'
        strokeWidth='2.4'
        strokeLinecap='round'
        aria-hidden='true'
      >
        <path d='M6 6l12 12M18 6L6 18' />
      </svg>
    </button>
  );
}

type RevealButtonProps = {
  isRevealed: boolean;
  onClick: () => void;
};

function RevealButton({ isRevealed, onClick }: RevealButtonProps) {
  return (
    <button
      type='button'
      className='slcn-login-page__field-button'
      onClick={onClick}
      aria-label={isRevealed ? '비밀번호 숨기기' : '비밀번호 보기'}
    >
      <svg
        width='18'
        height='18'
        viewBox='0 0 24 24'
        fill='none'
        stroke='currentColor'
        strokeWidth='2'
        strokeLinecap='round'
        strokeLinejoin='round'
        aria-hidden='true'
      >
        <path d='M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z' />
        <circle cx='12' cy='12' r='3' />
        {isRevealed ? <path d='M4 4l16 16' /> : null}
      </svg>
    </button>
  );
}

export function LoginPage({ device }: LoginPageProps) {
  const location = useLocation();
  const navigate = useNavigate();
  const authPhase = useAuthStore(selectAuthPhase);
  const loginMutation = useLogin();
  const externalRedirectTarget = resolveExternalRedirectTarget(location.search);
  const redirectTarget = resolvePostAuthRedirectTarget(location.search, device);
  const userNameInputRef = useRef<HTMLInputElement>(null);
  const passwordInputRef = useRef<HTMLInputElement>(null);
  const [userName, setUserName] = useState('');
  const [password, setPassword] = useState('');
  const [isPasswordRevealed, setIsPasswordRevealed] = useState(false);

  useEffect(() => {
    if (authPhase !== 'authenticated') {
      return;
    }

    if (externalRedirectTarget) {
      window.location.assign(externalRedirectTarget);
      return;
    }

    navigate(redirectTarget, { replace: true });
  }, [authPhase, navigate, redirectTarget, externalRedirectTarget]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    try {
      await loginMutation.mutateAsync({
        userName,
        password,
      });
    } catch {
      return;
    }
  }

  function clearUserName() {
    setUserName('');
    userNameInputRef.current?.focus();
  }

  function updatePassword(value: string) {
    setPassword(value);

    if (!value) {
      setIsPasswordRevealed(false);
    }
  }

  function clearPassword() {
    updatePassword('');
    passwordInputRef.current?.focus();
  }

  return (
    <Card className='slcn-login-page' tone='default'>
      <div className='slcn-login-page__hero'>
        <img src={logo} alt='Seoul Chonnom' className='slcn-login-page__logo' />
        <h1 className='slcn-login-page__title'>로그인</h1>
      </div>
      <form className='slcn-login-page__form' onSubmit={handleSubmit}>
        <TextField
          ref={userNameInputRef}
          name='userName'
          label='아이디'
          placeholder='아이디를 입력해 주세요'
          autoComplete='username'
          value={userName}
          onChange={(event) => setUserName(event.target.value)}
          trailing={
            userName ? (
              <ClearButton
                label='아이디 입력값 지우기'
                onClick={clearUserName}
              />
            ) : null
          }
          required
        />
        <TextField
          ref={passwordInputRef}
          name='password'
          type={isPasswordRevealed ? 'text' : 'password'}
          label='비밀번호'
          placeholder='비밀번호를 입력해 주세요'
          autoComplete='current-password'
          value={password}
          onChange={(event) => updatePassword(event.target.value)}
          trailing={
            password ? (
              <span className='slcn-login-page__field-actions'>
                <ClearButton
                  label='비밀번호 입력값 지우기'
                  onClick={clearPassword}
                />
                <RevealButton
                  isRevealed={isPasswordRevealed}
                  onClick={() => setIsPasswordRevealed((value) => !value)}
                />
              </span>
            ) : null
          }
          required
        />
        {loginMutation.error ? (
          <div className='slcn-login-page__error' role='alert'>
            <svg
              width='15'
              height='15'
              viewBox='0 0 24 24'
              fill='none'
              stroke='currentColor'
              strokeWidth='2'
              aria-hidden='true'
            >
              <circle cx='12' cy='12' r='9' />
              <path d='M12 7v6M12 16.5v.5' />
            </svg>
            <span>아이디 또는 비밀번호를 다시 확인해 주세요.</span>
          </div>
        ) : null}
        <div className='slcn-login-page__actions'>
          <Button type='submit' fullWidth loading={loginMutation.isPending}>
            로그인
          </Button>
        </div>
      </form>
    </Card>
  );
}
