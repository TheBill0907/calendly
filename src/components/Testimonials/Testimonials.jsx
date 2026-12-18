import React, { useState } from 'react';
import { CUSTOMER_STORIES } from '../../data/calendlyData';
import styles from './Testimonials.module.scss';

export default function Testimonials() {
  const [activeIdx, setActiveIdx] = useState(0);
  const story = CUSTOMER_STORIES[activeIdx];

  const handlePrev = () => {
    setActiveIdx((prev) => (prev === 0 ? CUSTOMER_STORIES.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIdx((prev) => (prev === CUSTOMER_STORIES.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="stories" className={`${styles.testimonials} reveal`}>
      <div className={styles.testimonials__surface}>
        <div className={styles.testimonials__container}>
          <div className={styles.testimonials__header}>
            <div>
              <span className={styles.testimonials__overline}>Customer stories</span>
              <h2 className={styles.testimonials__title}>Real customers. Real results.</h2>
            </div>

            <div className={styles.testimonials__controls}>
              <button
                type="button"
                className={styles['testimonials__nav-btn']}
                aria-label="Previous customer story"
                onClick={handlePrev}
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M10 3.5L5.5 8L10 12.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
              <button
                type="button"
                className={styles['testimonials__nav-btn']}
                aria-label="Next customer story"
                onClick={handleNext}
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M6 3.5L10.5 8L6 12.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </div>
          </div>

          <article className={styles.testimonials__card}>
            <div className={styles['testimonials__card-copy']}>
              <span className={styles.testimonials__tag}>{story.tag}</span>
              <h3 className={styles.testimonials__stat}>{story.stat}</h3>
              <blockquote className={styles.testimonials__quote}>{story.quote}</blockquote>

              <div className={styles.testimonials__author}>
                <span
                  className={styles.testimonials__avatar}
                  style={{ backgroundColor: story.accent }}
                >
                  {story.initials}
                </span>
                <div>
                  <p className={styles.testimonials__name}>{story.name}</p>
                  <p className={styles.testimonials__role}>{story.role}</p>
                </div>
              </div>
            </div>

            <div
              className={styles.testimonials__portrait}
              style={{
                background: `radial-gradient(circle at 30% 25%, ${story.accent}55 0%, transparent 65%), linear-gradient(160deg, #102a49 0%, #091c34 100%)`,
              }}
            >
              <div className={styles['testimonials__portrait-badge']}>{story.company}</div>
              <div className={styles['testimonials__portrait-figure']} aria-hidden="true">
                <div
                  className={styles['testimonials__portrait-circle']}
                  style={{ borderColor: story.accent }}
                >
                  <span>{story.initials}</span>
                </div>
                <p className={styles['testimonials__portrait-metric']}>{story.stat}</p>
              </div>
            </div>
          </article>

          <div className={styles.testimonials__tabs} role="tablist" aria-label="Use cases">
            {CUSTOMER_STORIES.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={idx === activeIdx}
                className={`${styles.testimonials__tab} ${
                  idx === activeIdx ? styles['testimonials__tab--active'] : ''
                }`}
                onClick={() => setActiveIdx(idx)}
              >
                <span className={styles['testimonials__tab-company']}>{item.company}</span>
                <span className={styles['testimonials__tab-stat']}>{item.stat}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
