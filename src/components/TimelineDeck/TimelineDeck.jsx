import React, { useState } from 'react';
import { TIMELINE_CARDS } from '../../data/calendlyData';
import {
  SchedulingProductIcon,
  NotetakerProductIcon,
  PaymentsProductIcon,
  ContactsProductIcon,
  CallieProductIcon,
  CheckIcon,
} from '../../assets/icons/BrandIcons';
import styles from './TimelineDeck.module.scss';

function StepIcon({ type }) {
  switch (type) {
    case 'scheduling':
      return <SchedulingProductIcon size={22} />;
    case 'payments':
      return <PaymentsProductIcon size={22} />;
    case 'notetaker':
      return <NotetakerProductIcon size={22} />;
    case 'callie':
      return <CallieProductIcon size={22} />;
    default:
      return <ContactsProductIcon size={22} />;
  }
}

export default function TimelineDeck({ onOpenBooking }) {
  const [activeId, setActiveId] = useState('book');

  return (
    <section id="ai-management" className={`${styles.timeline} reveal`}>
      <div className={styles.timeline__container}>
        <div className={styles.timeline__header}>
          <span className={styles.timeline__overline}>AI meeting management</span>
          <h2 className={styles.timeline__title}>
            Built for people whose work runs on meetings
          </h2>
          <p className={styles.timeline__subtitle}>
            Meetings move you forward, but the work around them can slow you down. Calendly
            handles the tasks before, during, and after meetings, so you have more space for what
            matters.
          </p>
          <button
            type="button"
            className={styles.timeline__cta}
            onClick={() => onOpenBooking()}
          >
            Start for free
          </button>
        </div>

        <div className={styles.timeline__deck} role="tablist" aria-label="Meeting lifecycle">
          {TIMELINE_CARDS.map((card, index) => {
            const isActive = card.id === activeId;
            return (
              <article
                key={card.id}
                className={`${styles.timeline__card} ${styles[`timeline__card--${card.theme}`]} ${
                  isActive ? styles['timeline__card--active'] : styles['timeline__card--resting']
                }`}
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={styles['timeline__card-trigger']}
                  onClick={() => setActiveId(card.id)}
                >
                  <div className={styles['timeline__card-top']}>
                    <span className={styles['timeline__card-step']}>0{index + 1}</span>
                    <h3 className={styles['timeline__card-title']}>{card.title}</h3>
                  </div>

                  {!isActive && (
                    <div className={styles['timeline__resting-body']}>
                      <p className={styles['timeline__resting-text']}>{card.restingText}</p>
                      <div className={styles['timeline__resting-mini']} aria-hidden="true">
                        <span className={styles['timeline__mini-dot']} />
                        <span className={styles['timeline__mini-bar']} />
                        <span className={styles['timeline__mini-bar--short']} />
                      </div>
                    </div>
                  )}
                </button>

                {isActive && (
                  <div className={styles['timeline__active-body']}>
                    <div className={styles['timeline__active-copy']}>
                      <p className={styles['timeline__active-text']}>{card.activeText}</p>

                      <ul className={styles.timeline__steps}>
                        {card.steps.map((step) => (
                          <li key={step.text} className={styles['timeline__step-item']}>
                            <span className={styles['timeline__step-icon']}>
                              <StepIcon type={step.icon} />
                            </span>
                            <span className={styles['timeline__step-text']}>{step.text}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className={styles['timeline__preview-box']}>
                      <div className={styles['timeline__preview-top']}>
                        <span className={styles['timeline__preview-badge']}>
                          <CheckIcon size={12} />
                          <span>{card.preview.badge}</span>
                        </span>
                      </div>
                      <p className={styles['timeline__preview-title']}>{card.preview.header}</p>
                      <p className={styles['timeline__preview-meta']}>{card.preview.meta}</p>
                      <div className={styles['timeline__preview-chips']}>
                        {card.preview.chips.map((chip) => (
                          <span key={chip} className={styles['timeline__preview-chip']}>
                            {chip}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
