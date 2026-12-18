import React, { useState } from 'react';
import { INTEGRATION_ROWS, ECOSYSTEM_CARDS } from '../../data/calendlyData';
import { IntegrationLogo } from '../../assets/icons/IntegrationLogos';
import { ArrowRightIcon, ArrowUpRightIcon } from '../../assets/icons/BrandIcons';
import styles from './Integrations.module.scss';

export default function Integrations({ onOpenBooking }) {
  const [selectedTool, setSelectedTool] = useState(null);

  return (
    <section id="integrations" className={`${styles.integrations} reveal`}>
      <div className={styles.integrations__container}>
        <div className={styles.integrations__header}>
          <span className={styles.integrations__overline}>150+ integrations</span>
          <h2 className={styles.integrations__title}>
            Connect Calendly with your favorite tools
          </h2>
          <p className={styles.integrations__subtitle}>
            Our extensive list of integrations makes Calendly flexible.
          </p>
          <button
            type="button"
            className={styles.integrations__cta}
            onClick={() => onOpenBooking()}
          >
            <span>View all integrations</span>
            <ArrowRightIcon size={16} />
          </button>
        </div>

        <div className={styles.integrations__tiles} role="list" aria-label="Featured integrations">
          {INTEGRATION_ROWS.map((row, rowIdx) => (
            <div
              key={`row-${rowIdx}`}
              className={`${styles.integrations__row} ${
                row.length === 2 ? styles['integrations__row--centered'] : ''
              }`}
            >
              {row.map((tool) => {
                const isSelected = selectedTool?.id === tool.id;
                return (
                  <button
                    key={tool.id}
                    type="button"
                    role="listitem"
                    title={`${tool.name} (${tool.category})`}
                    className={`${styles.integrations__tile} ${
                      isSelected ? styles['integrations__tile--active'] : ''
                    }`}
                    onClick={() => setSelectedTool(isSelected ? null : tool)}
                  >
                    <IntegrationLogo id={tool.id} />
                    <span className={styles['integrations__tile-name']}>{tool.name}</span>
                  </button>
                );
              })}
            </div>
          ))}
        </div>

        {selectedTool && (
          <div className={styles.integrations__detail} role="status">
            <div>
              <strong>{selectedTool.name}</strong> · {selectedTool.category} integration ready for
              instant sync with Calendly Scheduling & Notetaker.
            </div>
            <button
              type="button"
              className={styles['integrations__detail-btn']}
              onClick={() => onOpenBooking()}
            >
              Test with {selectedTool.name}
            </button>
          </div>
        )}

        <div className={styles.integrations__suites}>
          {ECOSYSTEM_CARDS.map((card) => (
            <button
              key={card.id}
              type="button"
              className={styles['integrations__suite-card']}
              style={{ backgroundColor: card.accent }}
              onClick={() => onOpenBooking()}
            >
              <div className={styles['integrations__suite-top']}>
                <h3 className={styles['integrations__suite-title']}>{card.title}</h3>
                <span className={styles['integrations__suite-arrow']}>
                  <ArrowUpRightIcon size={16} />
                </span>
              </div>
              <p className={styles['integrations__suite-desc']}>{card.description}</p>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
