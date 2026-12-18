import React, { useState } from 'react';
import { FOOTER_COLUMNS } from '../../data/calendlyData';
import { CalendlyLogo, GlobeIcon, ChevronDownIcon } from '../../assets/icons/BrandIcons';
import styles from './Footer.module.scss';

const DOWNLOAD_APPS = ['Apple', 'Google Play', 'Edge', 'Safari', 'Chrome', 'Firefox', 'Outlook'];
const SOCIAL_CHANNELS = ['X', 'Instagram', 'Facebook', 'LinkedIn', 'YouTube'];

export default function Footer({ onNavigateSection, onOpenAuth, onOpenBooking }) {
  const [language, setLanguage] = useState('English');

  const handleLinkClick = (link) => {
    if (link.action === 'signup') {
      onOpenBooking();
      return;
    }
    if (link.action) {
      onOpenAuth(link.action);
      return;
    }
    if (link.target) {
      onNavigateSection(link.target);
    }
  };

  return (
    <footer id="footer" className={styles.footer}>
      <div className={styles.footer__card}>
        <div className={styles.footer__top}>
          <div className={styles.footer__brand}>
            <h2 className={styles.footer__tagline}>
              Make space for
              <br />
              what matters.
            </h2>

            <a
              href="#hero"
              className={styles.footer__logo}
              aria-label="Back to top"
              onClick={(e) => {
                e.preventDefault();
                onNavigateSection('#hero');
              }}
            >
              <CalendlyLogo light />
            </a>
          </div>

          <div className={styles.footer__columns}>
            {FOOTER_COLUMNS.map((col, idx) => (
              <div key={`col-${idx}`} className={styles.footer__col}>
                {col.groups.map((group) => (
                  <div key={group.heading} className={styles.footer__group}>
                    <h3 className={styles['footer__group-title']}>{group.heading}</h3>
                    <ul className={styles.footer__list}>
                      {group.links.map((link) => (
                        <li key={link.label}>
                          <button
                            type="button"
                            className={styles.footer__link}
                            onClick={() => handleLinkClick(link)}
                          >
                            <span>{link.label}</span>
                            {link.badge && (
                              <span className={styles['footer__hiring-badge']}>{link.badge}</span>
                            )}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className={styles.footer__utilities}>
          <div className={styles['footer__util-block']}>
            <span className={styles['footer__util-label']}>Downloads</span>
            <div className={styles['footer__icon-row']}>
              {DOWNLOAD_APPS.map((app) => (
                <button
                  key={app}
                  type="button"
                  title={app}
                  className={styles['footer__util-tile']}
                  onClick={() => onNavigateSection('#integrations')}
                >
                  {app.slice(0, 2).toUpperCase()}
                </button>
              ))}
            </div>
          </div>

          <div className={styles['footer__util-block']}>
            <span className={styles['footer__util-label']}>Join us on social</span>
            <div className={styles['footer__icon-row']}>
              {SOCIAL_CHANNELS.map((social) => (
                <button
                  key={social}
                  type="button"
                  title={`Calendly on ${social}`}
                  className={styles['footer__util-tile']}
                  onClick={() => onOpenAuth('sales')}
                >
                  {social.slice(0, 2)}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className={styles.footer__bottom}>
          <div className={styles.footer__lang}>
            <GlobeIcon size={14} />
            <select
              aria-label="Language selector"
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
            >
              <option value="English">English</option>
              <option value="Français">Français</option>
              <option value="Español">Español</option>
              <option value="Deutsch">Deutsch</option>
            </select>
            <ChevronDownIcon size={12} />
          </div>

          <div className={styles.footer__legal}>
            <button type="button" onClick={() => onOpenAuth('legal')}>
              Privacy Policy
            </button>
            <button type="button" onClick={() => onOpenAuth('legal')}>
              Legal
            </button>
            <button type="button" onClick={() => onOpenAuth('legal')}>
              Status
            </button>
            <button type="button" onClick={() => onOpenAuth('legal')}>
              Cookie Settings
            </button>
            <button type="button" onClick={() => onOpenAuth('legal')}>
              Your Privacy Choices
            </button>
          </div>

          <p className={styles.footer__copy}>© Copyright Calendly 2026</p>
        </div>
      </div>
    </footer>
  );
}
