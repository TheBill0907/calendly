import React from 'react';
import { MARQUEE_HIGHLIGHTS } from '../../data/calendlyData';
import styles from './CTA.module.scss';

export default function CTA({ onOpenBooking }) {
  return (
    <section id="cta-panel" className={`${styles.cta} reveal`}>
      <div className={styles.cta__container}>
        <div className={styles.cta__header}>
          <span className={styles.cta__overline}>Get started</span>
          <h2 className={styles.cta__title}>From the first meeting to the follow-up</h2>
          <p className={styles.cta__subtitle}>
            All of the work around meetings, handled in one place. Book time, capture every
            discussion, and keep next steps moving without the manual work.
          </p>
          <button
            type="button"
            className={styles.cta__button}
            onClick={() => onOpenBooking()}
          >
            Start for free
          </button>
        </div>

        <div className={styles.cta__marquee} role="group" aria-label="Product highlights">
          {MARQUEE_HIGHLIGHTS.map((card) => (
            <article
              key={card.id}
              className={styles.cta__card}
              style={{ background: card.bg }}
              onClick={() => onOpenBooking()}
            >
              <div className={styles['cta__card-tags']}>
                <span className={styles['cta__card-pill']}>{card.topTag}</span>
                <span className={styles['cta__card-pill']}>{card.bottomTag}</span>
              </div>

              <div className={styles['cta__card-mockup']}>
                <span className={styles['cta__card-product']}>{card.product}</span>
                <h3 className={styles['cta__card-title']}>{card.title}</h3>
                <p className={styles['cta__card-detail']}>{card.detail}</p>
                <p className={styles['cta__card-sub']}>{card.sub}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
