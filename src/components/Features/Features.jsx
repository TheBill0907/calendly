import React, { useState, useEffect } from 'react';
import { NOTETAKER_ITEMS, PAYMENTS_ITEMS } from '../../data/calendlyData';
import {
  NotetakerProductIcon,
  PaymentsProductIcon,
  ArrowUpRightIcon,
  CheckIcon,
} from '../../assets/icons/BrandIcons';
import styles from './Features.module.scss';

function FeatureAccordionSection({
  id,
  theme,
  reverse,
  productLabel,
  title,
  items,
  onOpenBooking,
}) {
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % items.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [items.length]);

  return (
    <section id={id} className={`${styles.features} reveal`}>
      <div className={styles.features__container}>
        <div
          className={`${styles.features__grid} ${
            reverse ? styles['features__grid--reverse'] : ''
          }`}
        >
          {/* Copy & Accordion Column */}
          <div className={styles.features__content}>
            <div className={styles.features__eyebrow}>
              <span
                className={`${styles.features__badge} ${
                  theme === 'lilac'
                    ? styles['features__badge--lilac']
                    : styles['features__badge--jade']
                }`}
              >
                {theme === 'lilac' ? (
                  <NotetakerProductIcon size={18} />
                ) : (
                  <PaymentsProductIcon size={18} />
                )}
                <span>{productLabel}</span>
              </span>
              <span className={styles.features__new}>New</span>
            </div>

            <h2 className={styles.features__title}>{title}</h2>

            <div className={styles.features__accordion}>
              {items.map((item, idx) => {
                const isOpen = idx === activeIdx;
                return (
                  <div
                    key={item.id}
                    className={`${styles.features__item} ${
                      isOpen ? styles['features__item--open'] : ''
                    }`}
                  >
                    <button
                      type="button"
                      className={styles['features__item-trigger']}
                      aria-expanded={isOpen}
                      onClick={() => setActiveIdx(idx)}
                    >
                      <span
                        className={`${styles.features__ring} ${
                          theme === 'lilac'
                            ? styles['features__ring--lilac']
                            : styles['features__ring--jade']
                        } ${isOpen ? styles['features__ring--active'] : ''}`}
                      >
                        {idx + 1}
                      </span>
                      <span className={styles['features__item-title']}>{item.title}</span>
                      <span
                        className={styles['features__item-link']}
                        onClick={(e) => {
                          e.stopPropagation();
                          onOpenBooking({ eventTypeIndex: theme === 'jade' ? 2 : 0 });
                        }}
                        aria-label={`Try ${item.title}`}
                      >
                        <ArrowUpRightIcon size={15} />
                      </span>
                    </button>

                    {isOpen && (
                      <p className={styles['features__item-desc']}>{item.description}</p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Interactive Visual Frame */}
          <div
            className={`${styles.features__visual} ${
              theme === 'lilac'
                ? styles['features__visual--lilac']
                : styles['features__visual--jade']
            }`}
          >
            {theme === 'lilac' ? (
              <div className={styles['features__panel']}>
                <div className={styles['features__panel-top']}>
                  <span className={styles['features__panel-pill']}>Notetaker · {items[activeIdx].title}</span>
                  <span className={styles['features__panel-meta']}>Zoom · Google Meet · Teams</span>
                </div>
                <h3 className={styles['features__panel-heading']}>
                  {activeIdx === 0 && 'Executive Sync — Summary & Next Steps'}
                  {activeIdx === 1 && 'Pre-drafted Follow-up Email'}
                  {activeIdx === 2 && 'Auto-synced to HubSpot & Salesforce'}
                  {activeIdx === 3 && 'Ask Callie about any past meeting'}
                </h3>
                <div className={styles['features__panel-rows']}>
                  {[
                    'Captured 100% of speaker transcript in real time',
                    'Extracted 4 owner-assigned action items automatically',
                    'Shared password-protected recap with stakeholders',
                  ].map((line) => (
                    <div key={line} className={styles['features__panel-row']}>
                      <CheckIcon size={14} />
                      <span>{line}</span>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className={styles['features__panel']}>
                <div className={styles['features__panel-top']}>
                  <span
                    className={`${styles['features__panel-pill']} ${styles['features__panel-pill--jade']}`}
                  >
                    Payments · {items[activeIdx].title}
                  </span>
                  <span className={styles['features__panel-meta']}>Stripe & PayPal</span>
                </div>
                <h3 className={styles['features__panel-heading']}>
                  {activeIdx === 0 && 'Upfront Deposit — $150.00 Paid'}
                  {activeIdx === 1 && '4-Session Coaching Package — $560'}
                  {activeIdx === 2 && 'Invoice #1049 — Paid on Schedule'}
                  {activeIdx === 3 && 'Instant Payment Link Shared'}
                </h3>
                <div className={styles['features__panel-rows']}>
                  {[
                    'Zero-friction checkout inside booking flow',
                    'Automatic receipt & calendar confirmation sent',
                    '100% attendance rate with upfront commitment',
                  ].map((line) => (
                    <div key={line} className={styles['features__panel-row']}>
                      <CheckIcon size={14} />
                      <span>{line}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Features({ onOpenBooking }) {
  return (
    <>
      <FeatureAccordionSection
        id="notetaker"
        theme="lilac"
        reverse={true}
        productLabel="Notetaker"
        title="Actionable recaps for every meeting"
        items={NOTETAKER_ITEMS}
        onOpenBooking={onOpenBooking}
      />
      <FeatureAccordionSection
        id="payments"
        theme="jade"
        reverse={false}
        productLabel="Payments"
        title="Flexible payment options that fit your business"
        items={PAYMENTS_ITEMS}
        onOpenBooking={onOpenBooking}
      />
    </>
  );
}
