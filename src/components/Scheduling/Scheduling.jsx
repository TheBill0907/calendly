import React, { useState } from 'react';
import { SCHEDULING_FEATURES } from '../../data/calendlyData';
import {
  SchedulingProductIcon,
  ArrowUpRightIcon,
  CheckIcon,
  ClockIcon,
} from '../../assets/icons/BrandIcons';
import styles from './Scheduling.module.scss';

function SchedulingVisual({ activeIndex, onOpenBooking }) {
  return (
    <div className={styles.scheduling__visual}>
      <div className={styles['scheduling__visual-card']}>
        {activeIndex === 0 && (
          <div className={styles['scheduling__mock']}>
            <div className={styles['scheduling__mock-head']}>
              <span className={styles['scheduling__mock-tag']}>Working Hours</span>
              <span className={styles['scheduling__mock-sub']}>Google & Outlook Synced</span>
            </div>
            <h4 className={styles['scheduling__mock-title']}>Weekly Availability</h4>
            <div className={styles['scheduling__hours-list']}>
              {[
                { day: 'Mon', slot: '9:00 AM – 5:00 PM', active: true },
                { day: 'Tue', slot: '9:00 AM – 5:00 PM', active: true },
                { day: 'Wed', slot: '10:00 AM – 4:00 PM', active: true },
                { day: 'Thu', slot: '9:00 AM – 5:00 PM', active: true },
                { day: 'Fri', slot: '9:00 AM – 2:00 PM', active: true },
              ].map((row) => (
                <div key={row.day} className={styles['scheduling__hours-row']}>
                  <span className={styles['scheduling__day-pill']}>{row.day}</span>
                  <span className={styles['scheduling__hours-time']}>{row.slot}</span>
                  <span className={styles['scheduling__toggle']} />
                </div>
              ))}
            </div>
          </div>
        )}

        {activeIndex === 1 && (
          <div className={styles['scheduling__mock']}>
            <div className={styles['scheduling__mock-head']}>
              <span className={styles['scheduling__mock-tag']}>Event Types</span>
              <span className={styles['scheduling__mock-sub']}>4 templates active</span>
            </div>
            <h4 className={styles['scheduling__mock-title']}>Pre-built meeting formats</h4>
            <div className={styles['scheduling__template-grid']}>
              {[
                { name: 'One-on-One', meta: '30 min · Direct link', color: '#006BFF' },
                { name: 'Group', meta: '45 min · Webinar', color: '#4D3589' },
                { name: 'Collective', meta: '60 min · Multi-host', color: '#0F5C58' },
                { name: 'Round Robin', meta: '30 min · Sales team', color: '#1E5EA7' },
              ].map((tpl) => (
                <div
                  key={tpl.name}
                  className={styles['scheduling__template-card']}
                  style={{ borderTopColor: tpl.color }}
                >
                  <strong>{tpl.name}</strong>
                  <span>{tpl.meta}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeIndex === 2 && (
          <div className={styles['scheduling__mock']}>
            <div className={styles['scheduling__mock-head']}>
              <span className={styles['scheduling__mock-tag']}>Workflows</span>
              <span className={styles['scheduling__mock-sub']}>Auto-reminders</span>
            </div>
            <h4 className={styles['scheduling__mock-title']}>Automated follow-through</h4>
            <div className={styles['scheduling__flow-list']}>
              {[
                { when: '24 hours before', action: 'Send branded email reminder' },
                { when: '1 hour before', action: 'Send SMS text with video link' },
                { when: '15 mins after', action: 'Send thank-you & survey link' },
              ].map((step) => (
                <div key={step.when} className={styles['scheduling__flow-item']}>
                  <ClockIcon size={15} />
                  <div>
                    <strong>{step.when}</strong>
                    <p>{step.action}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeIndex === 3 && (
          <div className={styles['scheduling__mock']}>
            <div className={styles['scheduling__mock-head']}>
              <span className={styles['scheduling__mock-tag']}>Routing Form</span>
              <span className={styles['scheduling__mock-sub']}>Lead Qualification</span>
            </div>
            <h4 className={styles['scheduling__mock-title']}>Match visitors instantly</h4>
            <div className={styles['scheduling__route-box']}>
              <p className={styles['scheduling__route-q']}>Company size: 250+ employees</p>
              <span className={styles['scheduling__route-arrow']}>Routed to Enterprise AE</span>
              <div className={styles['scheduling__route-match']}>
                <CheckIcon size={14} />
                <span>Round Robin · Available today at 2:00 PM</span>
              </div>
            </div>
          </div>
        )}

        {activeIndex === 4 && (
          <div className={styles['scheduling__mock']}>
            <div className={styles['scheduling__mock-head']}>
              <span className={styles['scheduling__mock-tag']}>Everywhere</span>
              <span className={styles['scheduling__mock-sub']}>iOS · Chrome · LinkedIn</span>
            </div>
            <h4 className={styles['scheduling__mock-title']}>Share links in one click</h4>
            <div className={styles['scheduling__chips-wrap']}>
              {['calendly.com/alex/30min', 'Chrome Extension', 'iOS & Android App', 'LinkedIn DM', 'AI Assistant'].map(
                (label) => (
                  <span key={label} className={styles['scheduling__anywhere-chip']}>
                    {label}
                  </span>
                )
              )}
            </div>
          </div>
        )}

        {activeIndex === 5 && (
          <div className={styles['scheduling__mock']}>
            <div className={styles['scheduling__mock-head']}>
              <span className={styles['scheduling__mock-tag']}>Admin Controls</span>
              <span className={styles['scheduling__mock-sub']}>SOC 2 · SAML SSO</span>
            </div>
            <h4 className={styles['scheduling__mock-title']}>Built to scale across orgs</h4>
            <div className={styles['scheduling__team-stats']}>
              <div>
                <strong>142</strong>
                <span>Active seats</span>
              </div>
              <div>
                <strong>99.9%</strong>
                <span>Uptime SLA</span>
              </div>
              <div>
                <strong>SCIM</strong>
                <span>Provisioning</span>
              </div>
            </div>
          </div>
        )}

        <button
          type="button"
          className={styles['scheduling__visual-cta']}
          onClick={() => onOpenBooking()}
        >
          Try interactive scheduler
        </button>
      </div>
    </div>
  );
}

export default function Scheduling({ onOpenBooking }) {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section id="scheduling" className={`${styles.scheduling} reveal`}>
      <div className={styles.scheduling__container}>
        <div className={styles.scheduling__grid}>
          <div className={styles.scheduling__left}>
            <div className={styles.scheduling__badge}>
              <SchedulingProductIcon size={18} />
              <span>Scheduling</span>
            </div>

            <h2 className={styles.scheduling__title}>
              A better way to book your meetings
            </h2>

            <div className={styles.scheduling__list}>
              {SCHEDULING_FEATURES.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <div
                    key={item.id}
                    className={`${styles.scheduling__item} ${
                      isActive ? styles['scheduling__item--active'] : ''
                    }`}
                  >
                    <button
                      type="button"
                      className={styles['scheduling__item-btn']}
                      onClick={() => setActiveIndex(idx)}
                    >
                      <div className={styles['scheduling__item-head']}>
                        <h3 className={styles['scheduling__item-title']}>{item.title}</h3>
                        <span
                          className={styles['scheduling__item-action']}
                          aria-label={`Open ${item.title}`}
                          onClick={(e) => {
                            e.stopPropagation();
                            onOpenBooking();
                          }}
                        >
                          <ArrowUpRightIcon size={16} />
                        </span>
                      </div>
                      <p className={styles['scheduling__item-desc']}>{item.description}</p>
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          <div className={styles.scheduling__right}>
            <SchedulingVisual activeIndex={activeIndex} onOpenBooking={onOpenBooking} />
          </div>
        </div>
      </div>
    </section>
  );
}
