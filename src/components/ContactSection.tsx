import React, { useEffect, useState } from 'react';
import { Check } from 'lucide-react';

interface ContactSectionProps {
  inputRef: React.RefObject<HTMLInputElement | null>;
}

const STORAGE_KEY = 'devconnect_community_email';
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const ContactSection: React.FC<ContactSectionProps> = ({ inputRef }) => {
  const [email, setEmail] = useState('');
  const [submittedEmail, setSubmittedEmail] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved && EMAIL_REGEX.test(saved)) {
        setSubmittedEmail(saved);
      }
    } catch {
      // Ignore storage access errors in restricted frames
    }
  }, []);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = email.trim();

    if (!trimmed) {
      setErrorMessage('Please enter your email address.');
      inputRef.current?.focus();
      return;
    }

    if (!EMAIL_REGEX.test(trimmed)) {
      setErrorMessage('Please enter a valid email address (for example, alex@example.com).');
      inputRef.current?.focus();
      return;
    }

    setErrorMessage(null);
    setSubmittedEmail(trimmed);
    setEmail('');

    try {
      window.localStorage.setItem(STORAGE_KEY, trimmed);
    } catch {
      // Ignore storage errors
    }
  };

  const handleReset = () => {
    setSubmittedEmail(null);
    setErrorMessage(null);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
    requestAnimationFrame(() => {
      inputRef.current?.focus();
    });
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="pt-10 pb-20 md:pt-14 md:pb-[6.5rem] scroll-mt-[76px]"
    >
      <div className="max-w-[1160px] mx-auto px-5 md:px-8">
        <div className="max-w-[680px] mx-auto bg-soft-ivory border border-dark-espresso/14 rounded-[16px] px-6 py-11 sm:px-14 sm:py-[3.75rem] shadow-[0_18px_44px_rgba(53,37,31,0.09)] text-center">
          <div className="inline-flex items-center gap-3 text-[0.8125rem] font-medium tracking-[0.08em] text-deep-burgundy mb-5">
            <span className="inline-block w-7 h-px bg-deep-burgundy" aria-hidden="true" />
            <span>Stay Connected</span>
            <span className="inline-block w-7 h-px bg-deep-burgundy" aria-hidden="true" />
          </div>

          <h2
            id="contact-heading"
            className="font-serif text-[clamp(1.9rem,3vw,2.5rem)] font-semibold leading-[1.18] text-dark-espresso mb-3.5 [text-wrap:balance]"
          >
            Join Our Developer Community
          </h2>

          <p className="text-base text-warm-grey max-w-[46ch] mx-auto mb-9">
            Enter your email below to connect with fellow learners, designers, and web builders.
          </p>

          {submittedEmail ? (
            <div
              role="status"
              aria-live="polite"
              className="max-w-[480px] mx-auto bg-mocha-cream/60 border border-dark-espresso/18 rounded-[12px] p-6 text-left"
            >
              <div className="flex items-start gap-3">
                <span className="mt-0.5 inline-flex items-center justify-center w-6 h-6 rounded-full bg-deep-burgundy text-soft-ivory shrink-0">
                  <Check className="w-3.5 h-3.5" strokeWidth={2.5} />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-serif text-lg font-semibold text-dark-espresso leading-snug">
                    Welcome to DevConnect
                  </p>
                  <p className="text-sm text-warm-grey mt-1 break-words">
                    Your invitation has been registered for{' '}
                    <span className="font-medium text-dark-espresso">{submittedEmail}</span>.
                  </p>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="mt-4 inline-flex items-center text-sm font-medium text-deep-burgundy hover:text-burgundy-hover underline underline-offset-4 transition-colors duration-200 cursor-pointer"
                  >
                    Register a different email
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="flex flex-col items-stretch gap-3 max-w-[480px] mx-auto text-left"
            >
              <label
                htmlFor="community-email"
                className="text-[0.8125rem] font-medium tracking-[0.05em] text-dark-espresso"
              >
                Email Address
              </label>

              <div className="flex flex-col sm:flex-row items-stretch gap-3">
                <input
                  ref={inputRef}
                  type="email"
                  id="community-email"
                  name="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errorMessage) setErrorMessage(null);
                  }}
                  placeholder="Enter your email address"
                  autoComplete="email"
                  aria-invalid={errorMessage ? 'true' : 'false'}
                  aria-describedby={errorMessage ? 'email-error' : undefined}
                  required
                  className="flex-1 min-w-0 font-sans text-base text-dark-espresso bg-mocha-cream border border-dark-espresso/24 hover:border-dark-espresso focus:bg-soft-ivory focus:border-deep-burgundy rounded-[6px] px-[1.15rem] py-[0.95rem] placeholder:text-warm-grey/80 transition-colors duration-200"
                />
                <button
                  type="submit"
                  className="shrink-0 inline-flex items-center justify-center bg-deep-burgundy hover:bg-burgundy-hover text-soft-ivory font-sans text-[0.9375rem] font-medium tracking-[0.03em] px-[1.85rem] py-[0.95rem] border border-deep-burgundy hover:border-burgundy-hover rounded-[6px] shadow-[0_6px_18px_rgba(114,47,55,0.22)] hover:shadow-[0_10px_24px_rgba(114,47,55,0.28)] hover:-translate-y-0.5 active:translate-y-0 transition-[background-color,border-color,transform,box-shadow] duration-200 cursor-pointer whitespace-nowrap"
                >
                  Submit
                </button>
              </div>

              {errorMessage && (
                <p
                  id="email-error"
                  role="alert"
                  className="text-sm font-medium text-deep-burgundy mt-1"
                >
                  {errorMessage}
                </p>
              )}
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
