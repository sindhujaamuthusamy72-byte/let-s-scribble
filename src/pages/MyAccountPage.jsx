import { Link } from 'react-router-dom';
import { Cake, Lock, LogOut, Package, Sparkles } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { useAuth } from '@/hooks/useAuth';
import { useShop } from '@/hooks/useShop';
import './MyAccountPage.css';

function formatBirthDateDisplay(birthDate, birthdayInfo) {
  if (!birthDate && !birthdayInfo) return 'Not registered';
  if (birthdayInfo) {
    return `${birthdayInfo.monthName} ${birthdayInfo.day} (${birthdayInfo.birthDate})`;
  }
  return birthDate;
}

export function MyAccountPage() {
  const { user, birthdayInfo, isAuthenticated, openSignInModal, signOut } = useAuth();
  const { isBirthdayDiscountActive } = useShop();

  return (
    <section className="account-page">
      <Container className="account-page__container">
        <header className="account-header">
          <p className="account-header__eyebrow">Personal Desk</p>
          <h1 className="account-header__title">My Account</h1>
          <p className="account-header__subtitle">
            Your registered stationery account and Birthday Club privileges.
          </p>
        </header>

        {!isAuthenticated ? (
          <div className="account-card account-card--guest">
            <h2 className="account-card__title">Sign in to view your account</h2>
            <p className="account-card__text">
              Create an account with your birthday or sign in to access your Birthday Club discount,
              saved shopping bag, and wishlist.
            </p>
            <button
              type="button"
              className="account-primary-btn"
              onClick={() => openSignInModal()}
            >
              Sign in or Create Account
            </button>
          </div>
        ) : (
          <div className="account-grid">
            <div className="account-card">
              <div className="account-card__head">
                <h2 className="account-card__title">Profile Details</h2>
                <button
                  type="button"
                  className="account-signout-btn"
                  onClick={signOut}
                >
                  <LogOut size={14} strokeWidth={1.65} aria-hidden="true" />
                  <span>Sign out</span>
                </button>
              </div>

              <div className="account-field">
                <label className="account-field__label" htmlFor="account-email">
                  Email address
                </label>
                <input
                  id="account-email"
                  type="text"
                  className="account-field__input"
                  value={user?.email || ''}
                  readOnly
                  aria-readonly="true"
                />
              </div>

              <div className="account-field">
                <div className="account-field__label-row">
                  <label className="account-field__label" htmlFor="account-birthday">
                    Registered birthday
                  </label>
                  <span className="account-lock-badge">
                    <Lock size={12} strokeWidth={1.8} aria-hidden="true" />
                    <span>Locked after signup</span>
                  </span>
                </div>
                <input
                  id="account-birthday"
                  type="text"
                  className="account-field__input account-field__input--locked"
                  value={formatBirthDateDisplay(user?.birthDate, birthdayInfo)}
                  readOnly
                  disabled
                  aria-readonly="true"
                />
                <p className="account-field__hint">
                  Birthdays are collected once during account registration to keep Birthday Club
                  privileges fair and cannot be edited from your profile.
                </p>
              </div>
            </div>

            <div className="account-card">
              <div className="account-card__head">
                <h2 className="account-card__title">Birthday Club Privileges</h2>
                <Cake size={18} strokeWidth={1.6} className="account-card__icon" aria-hidden="true" />
              </div>

              {birthdayInfo ? (
                <div className="account-club-info">
                  <div className="account-club-stat">
                    <span className="account-club-stat__label">Eligible Month</span>
                    <strong className="account-club-stat__value">{birthdayInfo.monthName}</strong>
                  </div>
                  <div className="account-club-stat">
                    <span className="account-club-stat__label">Birthday Discount</span>
                    <strong className="account-club-stat__value">
                      {birthdayInfo.discountPercent}% off
                    </strong>
                  </div>
                  <p className="account-card__text">
                    {birthdayInfo.isActualBirthday ? (
                      <>
                        Happy Birthday! Your {birthdayInfo.discountPercent}% birthday privilege and
                        complimentary keepsake gift apply on orders today.
                      </>
                    ) : birthdayInfo.isBirthdayMonth ? (
                      <>
                        It is {birthdayInfo.monthName} — your {birthdayInfo.discountPercent}%
                        birthday discount is{' '}
                        {isBirthdayDiscountActive
                          ? 'active in your bag.'
                          : 'ready to claim on Why Choose Us.'}
                      </>
                    ) : (
                      <>
                        Your {birthdayInfo.discountPercent}% Birthday Club privilege unlocks
                        throughout {birthdayInfo.monthName}, with a complimentary gift on{' '}
                        {birthdayInfo.monthName} {birthdayInfo.day}.
                      </>
                    )}
                  </p>
                </div>
              ) : (
                <p className="account-card__text">
                  No birthday was recorded on this session. Sign out and create a new account to
                  register your birthday for Birthday Club rewards.
                </p>
              )}

              <div className="account-card__links">
                <Link to="/why-choose-us" className="account-link-btn">
                  <Sparkles size={15} strokeWidth={1.65} aria-hidden="true" />
                  <span>Birthday Privileges &amp; Kits</span>
                </Link>
                <Link to="/account/orders" className="account-link-btn account-link-btn--secondary">
                  <Package size={15} strokeWidth={1.65} aria-hidden="true" />
                  <span>Order History</span>
                </Link>
              </div>
            </div>
          </div>
        )}
      </Container>
    </section>
  );
}
