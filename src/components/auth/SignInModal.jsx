import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { X } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { useAuth } from '@/hooks/useAuth';
import { supabase } from '@/services/supabaseClient';
import './SignInModal.css';

export function SignInModal({ isOpen, onClose, returnFocusRef }) {
  const {
    user,
    isAuthenticated,
    isSupabaseConfigured,
    pendingAction,
    clearPendingAction,
    signUpDemo,
    signInDemo,
    signOut,
  } = useAuth();

  const [mode, setMode] = useState('signin'); // 'signin' | 'signup'
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [birthDate, setBirthDate] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const emailInputRef = useRef(null);

  const todayStr = new Date().toISOString().split('T')[0];

  useEffect(() => {
    if (!isOpen) {
      setErrorMsg('');
      setSubmitting(false);
      return undefined;
    }

    if (pendingAction?.type === 'CLAIM_BIRTHDAY') {
      setMode('signup');
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      emailInputRef.current?.focus();
    }, 10);

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        clearPendingAction();
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      returnFocusRef?.current?.focus();
    };
  }, [isOpen, onClose, returnFocusRef, clearPendingAction, pendingAction]);

  if (!isOpen) {
    return null;
  }

  const handleClose = () => {
    clearPendingAction();
    onClose();
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setErrorMsg('');

    if (mode === 'signup' && !birthDate) {
      setErrorMsg('Please select your date of birth to register your birthday privilege.');
      return;
    }

    if (isSupabaseConfigured && supabase) {
      setSubmitting(true);
      const result =
        mode === 'signup'
          ? await supabase.auth.signUp({
              email,
              password,
              options: { data: { birth_date: birthDate } },
            })
          : await supabase.auth.signInWithPassword({ email, password });
      setSubmitting(false);
      if (result.error) {
        setErrorMsg(result.error.message);
        return;
      }
      onClose();
      return;
    }

    if (mode === 'signup') {
      signUpDemo({ email, birthDate });
    } else {
      signInDemo({ email });
    }
  };

  const pendingItemName = pendingAction?.payload?.product?.name;
  const pendingKitTitle = pendingAction?.payload?.kitTitle;

  let helperNotice =
    'Customer preview access. Sign in or create an account to save your bag, wishlist, and birthday privilege.';
  if (pendingItemName) {
    helperNotice = `Sign in or sign up to save "${pendingItemName}" — your selection will complete right after.`;
  } else if (pendingKitTitle) {
    helperNotice = `Sign in or sign up to add "${pendingKitTitle}" to your shopping bag.`;
  } else if (pendingAction?.type === 'CLAIM_BIRTHDAY') {
    helperNotice =
      'Sign up with your birthday or sign in to check and activate your monthly Birthday Club discount.';
  }

  return (
    <div
      className="signin-backdrop"
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          handleClose();
        }
      }}
    >
      <div
        className="signin-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="signin-dialog-title"
      >
        <div className="signin-dialog__head">
          <div>
            <span className="eyebrow">Customer Account</span>
            <h2 id="signin-dialog-title" className="signin-dialog__title">
              {isAuthenticated
                ? 'Signed in to let\u2019s scribble.'
                : mode === 'signup'
                  ? 'Join let\u2019s scribble.'
                  : 'Sign in to let\u2019s scribble.'}
            </h2>
          </div>

          <button
            type="button"
            className="signin-dialog__close"
            onClick={handleClose}
            aria-label="Close sign in dialog"
          >
            <X size={18} strokeWidth={1.5} aria-hidden="true" />
          </button>
        </div>

        {isAuthenticated ? (
          <div className="signin-form">
            <p className="signin-dialog__notice">
              Signed in as <strong>{user?.email}</strong>.
              {user?.birthDate && ` Registered birthday: ${user.birthDate}.`}
            </p>
            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
              <Button
                type="button"
                variant="outline"
                onClick={async () => {
                  await signOut();
                  onClose();
                }}
              >
                Sign out
              </Button>
              <Button type="button" variant="primary" onClick={handleClose}>
                Continue shopping
              </Button>
            </div>
          </div>
        ) : (
          <>
            <div className="signin-tabs" role="tablist" aria-label="Account access mode">
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'signin'}
                className={`signin-tab ${mode === 'signin' ? 'is-active' : ''}`.trim()}
                onClick={() => {
                  setErrorMsg('');
                  setMode('signin');
                }}
              >
                Sign in
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'signup'}
                className={`signin-tab ${mode === 'signup' ? 'is-active' : ''}`.trim()}
                onClick={() => {
                  setErrorMsg('');
                  setMode('signup');
                }}
              >
                Create account
              </button>
            </div>

            <p className="signin-dialog__notice">{helperNotice}</p>

            <form className="signin-form" onSubmit={handleSubmit}>
              <div className="signin-form__field">
                <label htmlFor="signin-email" className="signin-form__label">
                  Email address
                </label>
                <input
                  ref={emailInputRef}
                  id="signin-email"
                  type="email"
                  className="signin-form__input"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  required
                />
              </div>

              <div className="signin-form__field">
                <label htmlFor="signin-password" className="signin-form__label">
                  Password
                </label>
                <input
                  id="signin-password"
                  type="password"
                  className="signin-form__input"
                  placeholder="••••••••"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  required
                />
              </div>

              {mode === 'signup' && (
                <div className="signin-form__field">
                  <label htmlFor="signup-birthdate" className="signin-form__label">
                    Date of birth (Birthday Club)
                  </label>
                  <input
                    id="signup-birthdate"
                    type="date"
                    max={todayStr}
                    className="signin-form__input"
                    value={birthDate}
                    onChange={(event) => setBirthDate(event.target.value)}
                    required
                  />
                  <span className="signin-form__hint">
                    Recorded once for your monthly Birthday Club discount (1%–12%) and cannot be
                    changed later from your profile.
                  </span>
                </div>
              )}

              {errorMsg && (
                <p className="signin-form__status" role="alert">
                  {errorMsg}
                </p>
              )}

              <Button type="submit" variant="primary" disabled={submitting}>
                {submitting
                  ? 'Please wait…'
                  : mode === 'signup'
                    ? 'Create account & continue'
                    : 'Continue'}
              </Button>
            </form>
          </>
        )}

        <div className="signin-dialog__footer">
          <Link to="/account" className="signin-dialog__link" onClick={handleClose}>
            View My Account
          </Link>
          <Link to="/why-choose-us" className="signin-dialog__link" onClick={handleClose}>
            Birthday Privileges
          </Link>
        </div>
      </div>
    </div>
  );
}
