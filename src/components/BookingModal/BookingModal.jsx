import React, { useState } from 'react';
import {
  CalendlyLogo,
  CloseIcon,
  ClockIcon,
  VideoIcon,
  GlobeIcon,
  CheckIcon,
} from '../../assets/icons/BrandIcons';
import styles from './BookingModal.module.scss';

const EVENT_TYPES = [
  {
    id: 'intro',
    title: '30 Min Discovery Call',
    duration: '30 min',
    location: 'Google Meet',
    price: 'Free',
    description: 'Walk through your team scheduling workflow and AI recap setup.',
  },
  {
    id: 'demo',
    title: '45 Min Enterprise Demo',
    duration: '45 min',
    location: 'Zoom Video',
    price: 'Free',
    description: 'Deep dive into routing forms, Salesforce sync, and admin controls.',
  },
  {
    id: 'consult',
    title: '60 Min Paid Strategy Session',
    duration: '60 min',
    location: 'Microsoft Teams',
    price: '$150 USD',
    description: 'Includes upfront Stripe deposit and automated Notetaker recap.',
  },
];

const CALENDAR_DAYS = [
  { day: null },
  { day: null },
  { day: null },
  { day: 1, avail: true },
  { day: 2, avail: true },
  { day: 3, avail: true },
  { day: 4, avail: false },
  { day: 5, avail: false },
  { day: 6, avail: true },
  { day: 7, avail: true },
  { day: 8, avail: true },
  { day: 9, avail: true },
  { day: 10, avail: true },
  { day: 11, avail: false },
  { day: 12, avail: false },
  { day: 13, avail: true },
  { day: 14, avail: true },
  { day: 15, avail: true },
  { day: 16, avail: true },
  { day: 17, avail: true },
  { day: 18, avail: false },
  { day: 19, avail: false },
  { day: 20, avail: true },
  { day: 21, avail: true },
  { day: 22, avail: true },
  { day: 23, avail: true },
  { day: 24, avail: true },
  { day: 25, avail: false },
];

const TIME_SLOTS = ['9:00 AM', '10:30 AM', '11:30 AM', '2:00 PM', '3:30 PM', '4:45 PM'];

const TIMEZONES = [
  'Asia/Ho_Chi_Minh (GMT+7)',
  'America/New_York (EDT)',
  'America/Los_Angeles (PDT)',
  'Europe/London (BST)',
];

export default function BookingModal({ isOpen, initialOptions, onClose }) {
  const [eventIdx, setEventIdx] = useState(initialOptions?.eventTypeIndex ?? 0);
  const [selectedDay, setSelectedDay] = useState(initialOptions?.initialDay ?? 16);
  const [selectedTime, setSelectedTime] = useState(initialOptions?.initialTime ?? '2:00 PM');
  const [timezone, setTimezone] = useState(TIMEZONES[0]);
  const [step, setStep] = useState('schedule'); // 'schedule' | 'details' | 'confirmed'
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    notes: '',
  });
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const activeEvent = EVENT_TYPES[eventIdx];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim()) {
      setError('Please enter your full name and work email.');
      return;
    }
    if (!formData.email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setStep('confirmed');
  };

  const resetBooking = () => {
    setStep('schedule');
    setFormData({ name: '', email: '', notes: '' });
    setError('');
  };

  return (
    <div
      className={styles.booking__backdrop}
      role="dialog"
      aria-modal="true"
      aria-label="Schedule a meeting with Calendly"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className={styles.booking__modal}>
        <button
          type="button"
          className={styles.booking__close}
          aria-label="Close booking dialog"
          onClick={onClose}
        >
          <CloseIcon size={18} />
        </button>

        <div className={styles.booking__grid}>
          {/* Left Summary Pane */}
          <aside className={styles.booking__sidebar}>
            <div className={styles.booking__brand}>
              <CalendlyLogo />
            </div>
            <p className={styles.booking__host}>Calendly Solutions Team</p>
            <h2 className={styles['booking__event-title']}>{activeEvent.title}</h2>

            <ul className={styles.booking__meta}>
              <li>
                <ClockIcon size={16} />
                <span>{activeEvent.duration}</span>
              </li>
              <li>
                <VideoIcon size={16} />
                <span>{activeEvent.location}</span>
              </li>
              <li>
                <GlobeIcon size={16} />
                <span>{timezone}</span>
              </li>
            </ul>

            <p className={styles.booking__desc}>{activeEvent.description}</p>

            <div className={styles['booking__type-switch']}>
              <p className={styles['booking__type-label']}>Select meeting type</p>
              {EVENT_TYPES.map((ev, idx) => (
                <button
                  key={ev.id}
                  type="button"
                  className={`${styles['booking__type-btn']} ${
                    eventIdx === idx ? styles['booking__type-btn--active'] : ''
                  }`}
                  onClick={() => {
                    setEventIdx(idx);
                    if (step === 'confirmed') setStep('schedule');
                  }}
                >
                  <span>{ev.title}</span>
                  <span className={styles['booking__type-price']}>{ev.price}</span>
                </button>
              ))}
            </div>
          </aside>

          {/* Right Interactive Pane */}
          <div className={styles.booking__main}>
            {step === 'schedule' && (
              <>
                <div className={styles['booking__step-header']}>
                  <h3 className={styles['booking__step-title']}>Select a Date & Time</h3>
                  <select
                    aria-label="Select timezone"
                    className={styles.booking__tz}
                    value={timezone}
                    onChange={(e) => setTimezone(e.target.value)}
                  >
                    {TIMEZONES.map((tz) => (
                      <option key={tz} value={tz}>
                        {tz}
                      </option>
                    ))}
                  </select>
                </div>

                <div className={styles.booking__picker}>
                  <div>
                    <p className={styles.booking__month}>July 2026</p>
                    <div className={styles.booking__weekdays}>
                      {['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'].map((d) => (
                        <span key={d}>{d}</span>
                      ))}
                    </div>
                    <div className={styles.booking__days}>
                      {CALENDAR_DAYS.map((cell, idx) =>
                        cell.day === null ? (
                          <span key={`b-empty-${idx}`} />
                        ) : (
                          <button
                            key={cell.day}
                            type="button"
                            disabled={!cell.avail}
                            className={`${styles.booking__day} ${
                              cell.avail ? styles['booking__day--avail'] : ''
                            } ${selectedDay === cell.day ? styles['booking__day--selected'] : ''}`}
                            onClick={() => setSelectedDay(cell.day)}
                          >
                            {cell.day}
                          </button>
                        )
                      )}
                    </div>
                  </div>

                  <div className={styles.booking__slots}>
                    <p className={styles['booking__slots-title']}>July {selectedDay}, 2026</p>
                    <div className={styles['booking__slots-list']}>
                      {TIME_SLOTS.map((slot) => (
                        <button
                          key={slot}
                          type="button"
                          className={`${styles.booking__slot} ${
                            selectedTime === slot ? styles['booking__slot--active'] : ''
                          }`}
                          onClick={() => setSelectedTime(slot)}
                        >
                          {slot}
                        </button>
                      ))}
                    </div>
                    <button
                      type="button"
                      className={styles['booking__next-btn']}
                      onClick={() => setStep('details')}
                    >
                      Next · Enter Details
                    </button>
                  </div>
                </div>
              </>
            )}

            {step === 'details' && (
              <form className={styles.booking__form} onSubmit={handleSubmit} noValidate>
                <div className={styles['booking__step-header']}>
                  <h3 className={styles['booking__step-title']}>Enter Details</h3>
                  <button
                    type="button"
                    className={styles['booking__back-btn']}
                    onClick={() => setStep('schedule')}
                  >
                    Change time
                  </button>
                </div>

                <div className={styles.booking__summary}>
                  <strong>{activeEvent.title}</strong> · July {selectedDay}, 2026 at {selectedTime}{' '}
                  ({timezone})
                </div>

                <label className={styles.booking__field}>
                  <span>Name *</span>
                  <input
                    type="text"
                    placeholder="Alex Nguyen"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                  />
                </label>

                <label className={styles.booking__field}>
                  <span>Email *</span>
                  <input
                    type="email"
                    placeholder="alex@company.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                  />
                </label>

                <label className={styles.booking__field}>
                  <span>Please share anything that will help prepare for our meeting</span>
                  <textarea
                    rows={3}
                    placeholder="Team size, preferred CRM, or questions..."
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  />
                </label>

                {error && <p className={styles.booking__error}>{error}</p>}

                <button type="submit" className={styles['booking__submit-btn']}>
                  {activeEvent.price === 'Free'
                    ? 'Schedule Event'
                    : `Pay ${activeEvent.price} & Schedule Event`}
                </button>
              </form>
            )}

            {step === 'confirmed' && (
              <div className={styles.booking__confirmed}>
                <div className={styles['booking__confirmed-badge']}>
                  <CheckIcon size={22} />
                </div>
                <h3 className={styles['booking__confirmed-title']}>You are scheduled</h3>
                <p className={styles['booking__confirmed-sub']}>
                  A calendar invitation has been sent to <strong>{formData.email}</strong>.
                </p>

                <div className={styles['booking__confirmed-card']}>
                  <p className={styles['booking__confirmed-name']}>{activeEvent.title}</p>
                  <p>Invitee: {formData.name}</p>
                  <p>
                    Date & Time: Thursday, July {selectedDay}, 2026 · {selectedTime}
                  </p>
                  <p>Timezone: {timezone}</p>
                  <p>Location: {activeEvent.location}</p>
                  {activeEvent.price !== 'Free' && <p>Payment Status: {activeEvent.price} Paid</p>}
                  {formData.notes && <p>Notes: {formData.notes}</p>}
                </div>

                <div className={styles['booking__confirmed-actions']}>
                  <button
                    type="button"
                    className={styles['booking__reschedule-btn']}
                    onClick={resetBooking}
                  >
                    Schedule another meeting
                  </button>
                  <button
                    type="button"
                    className={styles['booking__done-btn']}
                    onClick={onClose}
                  >
                    Done
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
