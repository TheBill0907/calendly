import React, { useState } from 'react';
import {
  CalendlyLogo,
  CloseIcon,
  GoogleIcon,
  MicrosoftIcon,
  CheckIcon,
} from '../../assets/icons/BrandIcons';
import styles from './AuthModal.module.scss';

export default function AuthModal({ modalState, onClose, onSwitchMode, onOpenBooking }) {
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!modalState?.open) return null;

  const { mode, provider } = modalState;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
  };

  const closeAndReset = () => {
    setSubmitted(false);
    setEmail('');
    setCompany('');
    onClose();
  };

  return (
    <div
      className={styles.auth__backdrop}
      role="dialog"
      aria-modal="true"
      aria-label="Calendly account dialog"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeAndReset();
      }}
    >
      <div className={styles.auth__modal}>
        <button
          type="button"
          className={styles.auth__close}
          aria-label="Close dialog"
          onClick={closeAndReset}
        >
          <CloseIcon size={18} />
        </button>

        <div className={styles.auth__logo}>
          <CalendlyLogo />
        </div>

        {(mode === 'login' || mode === 'signup') && (
          <>
            <h2 className={styles.auth__title}>
              {mode === 'login'
                ? 'Welcome back to Calendly'
                : provider
                  ? `Sign up with ${provider}`
                  : 'Create your free Calendly account'}
            </h2>
            <p className={styles.auth__subtitle}>
              {mode === 'login'
                ? 'Sign in to manage your scheduling links, Notetaker recaps, and payments.'
                : 'No credit card required. Start booking meetings in under 2 minutes.'}
            </p>

            {submitted ? (
              <div className={styles.auth__success}>
                <div className={styles['auth__success-icon']}>
                  <CheckIcon size={20} />
                </div>
                <p>
                  {mode === 'login' ? 'Signed in as ' : 'Verification link sent to '}
                  <strong>{email}</strong>
                </p>
                <button
                  type="button"
                  className={styles.auth__primary}
                  onClick={() => {
                    closeAndReset();
                    onOpenBooking();
                  }}
                >
                  Open Live Scheduler Demo
                </button>
              </div>
            ) : (
              <>
                <div className={styles.auth__oauth}>
                  <button
                    type="button"
                    className={styles['auth__oauth-btn']}
                    onClick={() => {
                      setEmail('alex.demo@gmail.com');
                      setSubmitted(true);
                    }}
                  >
                    <GoogleIcon size={18} />
                    <span>Continue with Google</span>
                  </button>
                  <button
                    type="button"
                    className={styles['auth__oauth-btn']}
                    onClick={() => {
                      setEmail('alex.demo@outlook.com');
                      setSubmitted(true);
                    }}
                  >
                    <MicrosoftIcon size={18} />
                    <span>Continue with Microsoft</span>
                  </button>
                </div>

                <div className={styles.auth__divider}>
                  <span>or</span>
                </div>

                <form className={styles.auth__form} onSubmit={handleSubmit}>
                  <label className={styles.auth__field}>
                    <span>Work email</span>
                    <input
                      type="email"
                      required
                      placeholder="name@company.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </label>
                  <button type="submit" className={styles.auth__primary}>
                    {mode === 'login' ? 'Log In' : 'Get started for free'}
                  </button>
                </form>

                <p className={styles.auth__switch}>
                  {mode === 'login' ? "Don't have an account? " : 'Already have an account? '}
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      onSwitchMode(mode === 'login' ? 'signup' : 'login');
                    }}
                  >
                    {mode === 'login' ? 'Sign up free' : 'Log in'}
                  </button>
                </p>
              </>
            )}
          </>
        )}

        {mode === 'sales' && (
          <>
            <h2 className={styles.auth__title}>Talk to Calendly Sales</h2>
            <p className={styles.auth__subtitle}>
              See how enterprise scheduling, routing forms, and Notetaker scale across your
              organization.
            </p>
            {submitted ? (
              <div className={styles.auth__success}>
                <div className={styles['auth__success-icon']}>
                  <CheckIcon size={20} />
                </div>
                <p>
                  Request received for <strong>{company || email}</strong>. Our team will reach out
                  shortly.
                </p>
                <button
                  type="button"
                  className={styles.auth__primary}
                  onClick={() => {
                    closeAndReset();
                    onOpenBooking({ eventTypeIndex: 1 });
                  }}
                >
                  Book a 45-min Enterprise Demo Now
                </button>
              </div>
            ) : (
              <form className={styles.auth__form} onSubmit={handleSubmit}>
                <label className={styles.auth__field}>
                  <span>Work email *</span>
                  <input
                    type="email"
                    required
                    placeholder="you@company.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </label>
                <label className={styles.auth__field}>
                  <span>Company name</span>
                  <input
                    type="text"
                    placeholder="Acme Corp"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                  />
                </label>
                <button type="submit" className={styles.auth__primary}>
                  Contact Sales
                </button>
              </form>
            )}
          </>
        )}

        {mode === 'pricing' && (
          <>
            <h2 className={styles.auth__title}>Simple plans for every team</h2>
            <p className={styles.auth__subtitle}>
              Start free with unlimited 1:1 scheduling, or upgrade for Notetaker, Payments, and
              admin controls.
            </p>
            <div className={styles.auth__plans}>
              {[
                { name: 'Free', price: '$0', desc: '1 calendar, unlimited 1-on-1s' },
                { name: 'Standard', price: '$10/seat/mo', desc: 'Multiple calendars, workflows, Stripe' },
                { name: 'Teams', price: '$16/seat/mo', desc: 'Routing forms, Salesforce, Round Robin' },
              ].map((plan) => (
                <div key={plan.name} className={styles['auth__plan-card']}>
                  <div>
                    <strong>{plan.name}</strong>
                    <p>{plan.desc}</p>
                  </div>
                  <span className={styles['auth__plan-price']}>{plan.price}</span>
                </div>
              ))}
            </div>
            <button
              type="button"
              className={styles.auth__primary}
              onClick={() => {
                closeAndReset();
                onOpenBooking();
              }}
            >
              Get started for free
            </button>
          </>
        )}

        {(mode === 'chat' || mode === 'legal') && (
          <>
            <h2 className={styles.auth__title}>
              {mode === 'chat' ? 'Calendly Help & Support' : 'Privacy & Legal Center'}
            </h2>
            <p className={styles.auth__subtitle}>
              {mode === 'chat'
                ? 'Need help setting up Scheduling, Notetaker, or Payments? Book a quick guided session or send us a message.'
                : 'Calendly adheres to SOC 2 Type II, ISO 27001, GDPR, and CCPA compliance standards.'}
            </p>
            <button
              type="button"
              className={styles.auth__primary}
              onClick={() => {
                closeAndReset();
                onOpenBooking();
              }}
            >
              Schedule a Guided Walkthrough
            </button>
          </>
        )}
      </div>
    </div>
  );
}
