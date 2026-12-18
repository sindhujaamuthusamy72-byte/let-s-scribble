import { useState } from 'react';
import { Clock, Mail, Phone } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import './ContactPage.css';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function DaintyBow() {
  return (
    <svg
      className="contact-bow"
      width="74"
      height="30"
      viewBox="0 0 92 36"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M46 15.5C38.5 7 25 3.5 23 11.2C21.3 17.6 35 19.2 46 15.5Z"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M46 15.5C53.5 7 67 3.5 69 11.2C70.7 17.6 57 19.2 46 15.5Z"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M44.5 16.5C34 22.5 22 28.5 6 31.5M47.5 16.5C58 22.5 70 28.5 86 31.5"
        stroke="currentColor"
        strokeWidth="1.15"
        strokeLinecap="round"
      />
      <circle cx="46" cy="15.5" r="2.2" fill="#F3E8D8" stroke="currentColor" strokeWidth="1.15" />
    </svg>
  );
}

function FlourishWave() {
  return (
    <svg
      className="contact-wave"
      width="170"
      height="14"
      viewBox="0 0 170 14"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M4 8.5C38 13.5 66 2 100 7.5C128 12 149 6 166 4.5"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function SocialIcons({ onSocialClick }) {
  return (
    <ul className="contact-social__list">
      <li>
        <button
          type="button"
          className="contact-social__btn"
          aria-label="Instagram (demonstration profile)"
          title="Instagram — demonstration link"
          onClick={() => onSocialClick('Instagram')}
        >
          <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
            <circle cx="12" cy="12" r="4.2" />
            <circle cx="17.4" cy="6.6" r="1" fill="currentColor" stroke="none" />
          </svg>
        </button>
      </li>
      <li>
        <button
          type="button"
          className="contact-social__btn"
          aria-label="YouTube (demonstration channel)"
          title="YouTube — demonstration link"
          onClick={() => onSocialClick('YouTube')}
        >
          <svg width="21" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M21.5 8.2a2.8 2.8 0 0 0-2-2C17.8 5.7 12 5.7 12 5.7s-5.8 0-7.5.5a2.8 2.8 0 0 0-2 2A29 29 0 0 0 2 12a29 29 0 0 0 .5 3.8 2.8 2.8 0 0 0 2 2c1.7.5 7.5.5 7.5.5s5.8 0 7.5-.5a2.8 2.8 0 0 0 2-2A29 29 0 0 0 22 12a29 29 0 0 0-.5-3.8Z" />
            <polygon points="10 9.4 15.2 12 10 14.6" fill="currentColor" stroke="none" />
          </svg>
        </button>
      </li>
      <li>
        <button
          type="button"
          className="contact-social__btn"
          aria-label="Pinterest (demonstration board)"
          title="Pinterest — demonstration link"
          onClick={() => onSocialClick('Pinterest')}
        >
          <svg width="18" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M8.5 20.5 11 11.2" />
            <path d="M7.6 13.8C6.6 12.6 6.4 10.6 7.2 8.7C8.2 6.2 11 5 13.7 5.4C16.7 5.8 18.6 8.3 18.1 11.2C17.6 14 15.4 15.6 13 15.4C11.9 15.3 11 14.7 10.6 13.9" />
          </svg>
        </button>
      </li>
      <li>
        <button
          type="button"
          className="contact-social__btn"
          aria-label="WhatsApp (demonstration desk)"
          title="WhatsApp — demonstration link"
          onClick={() => onSocialClick('WhatsApp')}
        >
          <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M20.5 11.8a8.5 8.5 0 0 1-12.5 7.5L3.5 20.5l1.2-4.3A8.5 8.5 0 1 1 20.5 11.8Z" />
            <path d="M9.4 8.9c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.7 1.6c.1.2.1.4-.1.6l-.4.5c-.1.1-.1.3 0 .5.4.8 1.2 1.6 2.1 2 .2.1.4.1.5-.1l.6-.6c.2-.2.4-.2.6-.1l1.5.8c.3.1.4.3.4.6-.1.7-.6 1.4-1.3 1.6-.9.2-2.2-.1-3.7-1.1-1.6-1-2.8-2.4-3.3-3.8-.3-.9-.2-1.9.4-2.6Z" />
          </svg>
        </button>
      </li>
    </ul>
  );
}

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [note, setNote] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedName, setSubmittedName] = useState('');
  const [socialNotice, setSocialNotice] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedNote = note.trim();

    if (!trimmedName) {
      setErrorMsg('Please write your name before sending.');
      return;
    }
    if (!trimmedEmail || !EMAIL_PATTERN.test(trimmedEmail)) {
      setErrorMsg('Please enter a valid email address so we can reply.');
      return;
    }
    if (!trimmedNote) {
      setErrorMsg('Please add a short note for our studio desk.');
      return;
    }

    setErrorMsg('');
    setSubmittedName(trimmedName);
    setName('');
    setEmail('');
    setNote('');
  };

  const handleReset = () => {
    setSubmittedName('');
    setErrorMsg('');
  };

  const handleSocialClick = (platform) => {
    setSocialNotice(`${platform} handle preview — demonstration social link.`);
  };

  return (
    <section className="contact-page" aria-labelledby="contact-heading">
      <Container className="contact-container">
        <div className="contact-grid">
          {/* Left Side — Contact Details */}
          <div className="contact-info">
            <DaintyBow />
            <h1 id="contact-heading" className="contact-heading">
              We&rsquo;d love a little
              <br />
              scribble from you.
            </h1>
            <FlourishWave />

            <ul className="contact-details" aria-label="Studio demonstration contact details">
              <li className="contact-details__item">
                <Mail size={19} strokeWidth={1.45} className="contact-details__icon" aria-hidden="true" />
                <a href="mailto:hello@letsscribble.in" className="contact-details__link">
                  hello@letsscribble.in
                </a>
              </li>
              <li className="contact-details__item">
                <Phone size={19} strokeWidth={1.45} className="contact-details__icon" aria-hidden="true" />
                <a href="tel:+919876543210" className="contact-details__link">
                  +91 98765 43210
                </a>
              </li>
              <li className="contact-details__item">
                <Clock size={19} strokeWidth={1.45} className="contact-details__icon" aria-hidden="true" />
                <span>Mon – Sat, 9:00 AM – 7:00 PM</span>
              </li>
            </ul>

            <p className="contact-demo-note">
              Demonstration studio details shown for preview purposes.
            </p>

            <div className="contact-social">
              <p className="contact-social__label">
                <span className="contact-social__rule" aria-hidden="true" />
                <span>Find us on</span>
                <span className="contact-social__rule" aria-hidden="true" />
              </p>
              <SocialIcons onSocialClick={handleSocialClick} />
              {socialNotice && (
                <p className="contact-social__notice" role="status">
                  {socialNotice}
                </p>
              )}
            </div>
          </div>

          {/* Right Side — Functional Envelope & Letter Form */}
          <div className="contact-stationery">
            <div className="contact-stationery__frame">
              <img
                src="/images/contact/contact-envelope.jpg"
                alt="Wax-sealed ivory stationery envelope resting beside a lined kraft sheet on draped cream gauze"
                className="contact-stationery__mobile-photo"
              />

              {submittedName ? (
                <div className="contact-paper-overlay contact-paper-overlay--sent" role="status">
                  <p className="contact-sent__eyebrow">Note sealed &amp; received</p>
                  <h2 className="contact-sent__title">
                    Thank you, <em>{submittedName}</em>.
                  </h2>
                  <p className="contact-sent__text">
                    Your little note has been tucked onto our studio desk (simulated preview
                    submission). We&rsquo;ll reply with a warm hello soon.
                  </p>
                  <button
                    type="button"
                    className="contact-sent__again"
                    onClick={handleReset}
                  >
                    Write another note →
                  </button>
                </div>
              ) : (
                <form className="contact-form" onSubmit={handleSubmit} noValidate>
                  <div className="contact-form__upper">
                    <div className="contact-field">
                      <label htmlFor="contact-name" className="contact-field__label">
                        Your Name <span aria-hidden="true">*</span>
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        className="contact-field__input"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        autoComplete="name"
                        required
                      />
                    </div>

                    <div className="contact-field">
                      <label htmlFor="contact-email" className="contact-field__label">
                        Your Email <span aria-hidden="true">*</span>
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        className="contact-field__input"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        autoComplete="email"
                        required
                      />
                    </div>

                    <div className="contact-field contact-field--note">
                      <label htmlFor="contact-note" className="contact-field__label">
                        Your Little Note <span aria-hidden="true">*</span>
                      </label>
                      <textarea
                        id="contact-note"
                        name="note"
                        rows={3}
                        className="contact-field__textarea"
                        value={note}
                        onChange={(e) => setNote(e.target.value)}
                        required
                      />
                    </div>

                    {errorMsg && (
                      <p className="contact-form__error" role="alert">
                        {errorMsg}
                      </p>
                    )}
                  </div>

                  <div className="contact-form__cta-slot">
                    <button type="submit" className="contact-form__submit">
                      <span>Send a little hello</span>
                      <span className="cta-arrow" aria-hidden="true">→</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
