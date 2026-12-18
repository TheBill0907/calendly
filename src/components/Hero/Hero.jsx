import React, { useState } from 'react';
import {
  GoogleIcon,
  MicrosoftIcon,
  SchedulingProductIcon,
  NotetakerProductIcon,
  PaymentsProductIcon,
  ArrowRightIcon,
  CheckIcon,
  ClockIcon,
  VideoIcon,
} from '../../assets/icons/BrandIcons';
import styles from './Hero.module.scss';

const HERO_TABS = [
  {
    id: 'scheduling',
    label: 'Scheduling',
    badge: null,
    heading: 'Book meetings with the world’s #1 scheduling tool',
    description:
      'Giving you complete control and total customization, Calendly is the easiest and most powerful way to find time to connect.',
    target: '#scheduling',
  },
  {
    id: 'notetaker',
    label: 'Notetaker',
    badge: 'New',
    heading: 'Actionable, shareable recaps for every meeting',
    description:
      'Finish the day knowing every meeting was captured, next steps were tracked, and follow-ups were handled.',
    target: '#notetaker',
  },
  {
    id: 'payments',
    label: 'Payments',
    badge: 'New',
    heading: 'Flexible, built-in payment tools',
    description:
      'Charge upfront for meetings, sell packages, and send invoices with payment features that make it easy to get paid.',
    target: '#payments',
  },
];

const JULY_DAYS = [
  { day: null },
  { day: null },
  { day: null },
  { day: 1, available: true },
  { day: 2, available: true },
  { day: 3, available: true },
  { day: 4, available: false },
  { day: 5, available: false },
  { day: 6, available: true },
  { day: 7, available: true },
  { day: 8, available: true },
  { day: 9, available: true },
  { day: 10, available: true },
  { day: 11, available: false },
  { day: 12, available: false },
  { day: 13, available: true },
  { day: 14, available: true },
  { day: 15, available: true },
  { day: 16, available: true },
  { day: 17, available: true },
  { day: 18, available: false },
];

const HERO_TIMES = ['9:00 AM', '10:30 AM', '2:00 PM', '3:30 PM'];

function HeroTabIcon({ id }) {
  if (id === 'scheduling') return <SchedulingProductIcon size={20} />;
  if (id === 'notetaker') return <NotetakerProductIcon size={20} />;
  return <PaymentsProductIcon size={20} />;
}

export default function Hero({ onOpenAuth, onOpenBooking, onNavigateSection }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedDay, setSelectedDay] = useState(16);
  const [selectedTime, setSelectedTime] = useState('2:00 PM');
  const [checkedActions, setCheckedActions] = useState([true, false, false]);
  const [paymentMode, setPaymentMode] = useState('upfront');

  const activeTab = HERO_TABS[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? HERO_TABS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === HERO_TABS.length - 1 ? 0 : prev + 1));
  };

  const toggleAction = (idx) => {
    setCheckedActions((prev) => prev.map((v, i) => (i === idx ? !v : v)));
  };

  return (
    <section id="hero" className={styles.hero}>
      <div className={styles.hero__frame}>
        <div className={styles.hero__header}>
          <h1 className={styles.hero__title}>
            All the work around
            <br />
            meetings, handled.
          </h1>
          <p className={styles.hero__subtitle}>
            From AI-powered scheduling to automated meeting recaps and follow-ups, get the
            busywork done with fewer tools and less effort.
          </p>

          <div className={styles.hero__ctas}>
            <button
              type="button"
              className={styles['hero__oauth-btn']}
              onClick={() => onOpenAuth('signup', 'Google')}
            >
              <GoogleIcon size={18} />
              <span>Sign up with Google</span>
            </button>
            <button
              type="button"
              className={styles['hero__oauth-btn']}
              onClick={() => onOpenAuth('signup', 'Microsoft')}
            >
              <MicrosoftIcon size={18} />
              <span>Sign up with Microsoft</span>
            </button>
          </div>

          <p className={styles['hero__email-note']}>
            <button
              type="button"
              className={styles['hero__email-link']}
              onClick={() => onOpenAuth('signup', 'Email')}
            >
              Sign up with email
            </button>
            <span aria-hidden="true"> • </span>
            <span>No credit card required</span>
          </p>
        </div>

        {/* Product Switcher Tabs */}
        <div className={styles.hero__tabs} role="tablist" aria-label="Calendly products">
          <button
            type="button"
            className={styles['hero__tab-arrow']}
            aria-label="Previous product"
            onClick={handlePrev}
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M10 3.5L5.5 8L10 12.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>

          {HERO_TABS.map((tab, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`${styles.hero__tab} ${isActive ? styles['hero__tab--active'] : ''}`}
                onClick={() => setActiveIndex(idx)}
              >
                <HeroTabIcon id={tab.id} />
                <span className={styles['hero__tab-label']}>{tab.label}</span>
                {tab.badge && <span className={styles['hero__tab-badge']}>{tab.badge}</span>}
              </button>
            );
          })}

          <button
            type="button"
            className={styles['hero__tab-arrow']}
            aria-label="Next product"
            onClick={handleNext}
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M6 3.5L10.5 8L6 12.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>

        {/* Floating Product Showcase Card */}
        <div className={styles.hero__showcase} role="tabpanel">
          <div className={styles['hero__showcase-copy']}>
            <div className={styles['hero__showcase-eyebrow']}>
              <HeroTabIcon id={activeTab.id} />
              <span className={styles['hero__showcase-product']}>{activeTab.label}</span>
              {activeTab.badge && (
                <span className={styles['hero__showcase-new']}>{activeTab.badge}</span>
              )}
            </div>
            <h2 className={styles['hero__showcase-title']}>{activeTab.heading}</h2>
            <p className={styles['hero__showcase-desc']}>{activeTab.description}</p>
            <div className={styles['hero__showcase-actions']}>
              <button
                type="button"
                className={styles['hero__showcase-link']}
                onClick={() => onNavigateSection(activeTab.target)}
              >
                <span>Learn more</span>
                <ArrowRightIcon size={16} />
              </button>
              {activeTab.id === 'scheduling' && (
                <button
                  type="button"
                  className={styles['hero__try-btn']}
                  onClick={() =>
                    onOpenBooking({
                      initialDay: selectedDay,
                      initialTime: selectedTime,
                    })
                  }
                >
                  Confirm {`Jul ${selectedDay}, ${selectedTime}`}
                </button>
              )}
            </div>
          </div>

          <div className={styles['hero__showcase-visual']}>
            {activeTab.id === 'scheduling' && (
              <div className={styles['hero__calendar-stage']}>
                <div className={styles['hero__calendar-card']}>
                  <div className={styles['hero__calendar-head']}>
                    <span className={styles['hero__calendar-month']}>July 2026</span>
                    <span className={styles['hero__calendar-sub']}>
                      <ClockIcon size={13} /> 30 min · <VideoIcon size={13} /> Google Meet
                    </span>
                  </div>
                  <div className={styles['hero__weekdays']}>
                    {['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'].map((wd) => (
                      <span key={wd}>{wd}</span>
                    ))}
                  </div>
                  <div className={styles['hero__days-grid']}>
                    {JULY_DAYS.map((cell, idx) =>
                      cell.day === null ? (
                        <span key={`empty-${idx}`} />
                      ) : (
                        <button
                          key={cell.day}
                          type="button"
                          disabled={!cell.available}
                          className={`${styles['hero__day-btn']} ${
                            cell.available ? styles['hero__day-btn--avail'] : ''
                          } ${selectedDay === cell.day ? styles['hero__day-btn--selected'] : ''}`}
                          onClick={() => setSelectedDay(cell.day)}
                        >
                          {cell.day}
                        </button>
                      )
                    )}
                  </div>
                  <div className={styles['hero__time-strip']}>
                    {HERO_TIMES.map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        className={`${styles['hero__time-pill']} ${
                          selectedTime === slot ? styles['hero__time-pill--active'] : ''
                        }`}
                        onClick={() => setSelectedTime(slot)}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab.id === 'notetaker' && (
              <div className={`${styles['hero__calendar-stage']} ${styles['hero__calendar-stage--lilac']}`}>
                <div className={styles['hero__recap-card']}>
                  <div className={styles['hero__recap-header']}>
                    <span className={styles['hero__recap-pill']}>AI Meeting Recap</span>
                    <span className={styles['hero__recap-time']}>Recorded 32m</span>
                  </div>
                  <h3 className={styles['hero__recap-title']}>Q3 Enterprise Rollout Sync</h3>
                  <p className={styles['hero__recap-summary']}>
                    Team aligned on deploying Calendly Scheduling + Notetaker to 45 Account
                    Executives starting Monday with Salesforce sync enabled.
                  </p>
                  <div className={styles['hero__recap-list']}>
                    {[
                      'Share onboarding deck & SSO checklist',
                      'Enable automated pre-call reminders',
                      'Send follow-up recap to 4 attendees',
                    ].map((item, idx) => (
                      <button
                        key={item}
                        type="button"
                        className={styles['hero__recap-item']}
                        onClick={() => toggleAction(idx)}
                      >
                        <span
                          className={`${styles['hero__recap-check']} ${
                            checkedActions[idx] ? styles['hero__recap-check--done'] : ''
                          }`}
                        >
                          {checkedActions[idx] && <CheckIcon size={11} />}
                        </span>
                        <span
                          className={
                            checkedActions[idx] ? styles['hero__recap-text--done'] : ''
                          }
                        >
                          {item}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab.id === 'payments' && (
              <div className={`${styles['hero__calendar-stage']} ${styles['hero__calendar-stage--teal']}`}>
                <div className={styles['hero__payment-card']}>
                  <div className={styles['hero__payment-tabs']}>
                    {[
                      { id: 'upfront', label: 'Booking Fee' },
                      { id: 'package', label: '3-Session Bundle' },
                      { id: 'invoice', label: 'Invoice' },
                    ].map((m) => (
                      <button
                        key={m.id}
                        type="button"
                        className={`${styles['hero__payment-tab']} ${
                          paymentMode === m.id ? styles['hero__payment-tab--active'] : ''
                        }`}
                        onClick={() => setPaymentMode(m.id)}
                      >
                        {m.label}
                      </button>
                    ))}
                  </div>
                  <div className={styles['hero__payment-body']}>
                    <div className={styles['hero__payment-row']}>
                      <div>
                        <p className={styles['hero__payment-name']}>
                          {paymentMode === 'upfront'
                            ? '60 Min Strategy Consultation'
                            : paymentMode === 'package'
                              ? 'Executive Coaching Package (3x)'
                              : 'Invoice #1048 · Project Retainer'}
                        </p>
                        <p className={styles['hero__payment-meta']}>
                          {paymentMode === 'upfront'
                            ? 'Collected upfront at booking'
                            : paymentMode === 'package'
                              ? 'Book anytime across 90 days'
                              : 'Due upon receipt · Auto-reminders on'}
                        </p>
                      </div>
                      <span className={styles['hero__payment-amount']}>
                        {paymentMode === 'upfront'
                          ? '$150'
                          : paymentMode === 'package'
                            ? '$420'
                            : '$1,250'}
                      </span>
                    </div>
                    <button
                      type="button"
                      className={styles['hero__payment-cta']}
                      onClick={() => onOpenBooking({ eventTypeIndex: 2 })}
                    >
                      Test booking with payment
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
