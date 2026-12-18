import React, { useState, useEffect, useRef } from 'react';
import { NAV_MENUS } from '../../data/calendlyData';
import {
  CalendlyLogo,
  ChevronDownIcon,
  MenuIcon,
  CloseIcon,
  ArrowRightIcon,
  SchedulingProductIcon,
  NotetakerProductIcon,
  PaymentsProductIcon,
  ContactsProductIcon,
} from '../../assets/icons/BrandIcons';
import styles from './Header.module.scss';

function ProductMenuIcon({ id }) {
  if (id === 'scheduling') return <SchedulingProductIcon size={24} />;
  if (id === 'notetaker') return <NotetakerProductIcon size={24} />;
  if (id === 'payments') return <PaymentsProductIcon size={24} />;
  return <ContactsProductIcon size={24} />;
}

export default function Header({ onOpenAuth, onNavigateSection, onOpenBooking }) {
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState('Product');
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef(null);
  const closeTimerRef = useRef(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') {
        setActiveDropdown(null);
        setMobileOpen(false);
      }
    };
    const handleClickOutside = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        setActiveDropdown(null);
      }
    };
    window.addEventListener('keydown', handleKey);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleMouseEnter = (name) => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    setActiveDropdown(name);
  };

  const handleMouseLeave = () => {
    closeTimerRef.current = setTimeout(() => {
      setActiveDropdown(null);
    }, 140);
  };

  const handleItemNavigate = (item) => {
    setActiveDropdown(null);
    setMobileOpen(false);
    if (item.action === 'sales') {
      onOpenAuth('sales');
      return;
    }
    if (item.action === 'pricing') {
      onOpenAuth('pricing');
      return;
    }
    if (item.target) {
      onNavigateSection(item.target);
    }
  };

  const activeMenu = activeDropdown ? NAV_MENUS[activeDropdown] : null;

  return (
    <header
      ref={headerRef}
      className={`${styles.header} ${scrolled ? styles['header--scrolled'] : ''}`}
      onMouseLeave={handleMouseLeave}
    >
      <div className={styles.header__inner}>
        <div className={styles.header__left}>
          <a
            href="#hero"
            className={styles.header__logo}
            aria-label="Calendly home"
            onClick={(e) => {
              e.preventDefault();
              onNavigateSection('#hero');
            }}
          >
            <CalendlyLogo />
          </a>

          <nav className={styles.header__nav} aria-label="Main navigation">
            {['Product', 'Solutions', 'Resources'].map((label) => {
              const isOpen = activeDropdown === label;
              return (
                <button
                  key={label}
                  type="button"
                  className={`${styles['header__nav-btn']} ${
                    isOpen ? styles['header__nav-btn--active'] : ''
                  }`}
                  aria-expanded={isOpen}
                  onMouseEnter={() => handleMouseEnter(label)}
                  onClick={() => setActiveDropdown(isOpen ? null : label)}
                >
                  <span>{label}</span>
                  <ChevronDownIcon size={13} rotated={isOpen} />
                </button>
              );
            })}
            <button
              type="button"
              className={styles['header__nav-link']}
              onClick={() => onOpenAuth('pricing')}
            >
              Pricing
            </button>
          </nav>
        </div>

        <div className={styles.header__actions}>
          <button
            type="button"
            className={styles['header__action-link']}
            onClick={() => onOpenAuth('sales')}
          >
            Talk to sales
          </button>
          <button
            type="button"
            className={styles['header__btn-login']}
            onClick={() => onOpenAuth('login')}
          >
            Log In
          </button>
          <button
            type="button"
            className={styles['header__btn-signup']}
            onClick={() => onOpenBooking()}
          >
            Get started for free
          </button>
        </div>

        <div className={styles['header__mobile-actions']}>
          <button
            type="button"
            className={styles['header__mobile-cta']}
            onClick={() => onOpenBooking()}
          >
            Get started
          </button>
          <button
            type="button"
            className={styles['header__hamburger']}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <CloseIcon size={22} /> : <MenuIcon size={22} />}
          </button>
        </div>
      </div>

      {/* Desktop Mega Dropdown */}
      {activeMenu && (
        <div
          className={styles.header__dropdown}
          onMouseEnter={() => {
            if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
          }}
        >
          <div className={styles['header__dropdown-card']}>
            {activeMenu.type === 'mega-product' ? (
              <div className={styles['header__mega-product']}>
                <div className={styles['header__mega-col']}>
                  <p className={styles['header__mega-heading']}>Products</p>
                  <div className={styles['header__product-grid']}>
                    {activeMenu.products.map((prod) => (
                      <button
                        key={prod.id}
                        type="button"
                        className={styles['header__product-item']}
                        onClick={() => handleItemNavigate(prod)}
                      >
                        <span className={styles['header__product-icon']}>
                          <ProductMenuIcon id={prod.id} />
                        </span>
                        <span className={styles['header__product-copy']}>
                          <span className={styles['header__product-title-row']}>
                            <span className={styles['header__product-title']}>{prod.title}</span>
                            {prod.badge && (
                              <span
                                className={`${styles.header__badge} ${
                                  prod.badge === 'Beta'
                                    ? styles['header__badge--beta']
                                    : styles['header__badge--new']
                                }`}
                              >
                                {prod.badge}
                              </span>
                            )}
                          </span>
                          <span className={styles['header__product-desc']}>
                            {prod.description}
                          </span>
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className={styles['header__platform-col']}>
                  <p className={styles['header__mega-heading']}>Platform</p>
                  <ul className={styles['header__platform-list']}>
                    {activeMenu.platform.map((item) => (
                      <li key={item.label}>
                        <button
                          type="button"
                          className={styles['header__platform-link']}
                          onClick={() => handleItemNavigate(item)}
                        >
                          <span>{item.label}</span>
                          <ArrowRightIcon size={14} />
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : (
              <div
                className={`${styles['header__mega-columns']} ${
                  activeMenu.columns.length === 4 ? styles['header__mega-columns--four'] : ''
                }`}
              >
                {activeMenu.columns.map((col) => (
                  <div key={col.heading} className={styles['header__mega-col']}>
                    <p className={styles['header__mega-heading']}>{col.heading}</p>
                    <ul className={styles['header__col-list']}>
                      {col.items.map((item) => (
                        <li key={item.title}>
                          <button
                            type="button"
                            className={styles['header__col-item']}
                            onClick={() => handleItemNavigate(item)}
                          >
                            <span className={styles['header__col-title']}>{item.title}</span>
                            <span className={styles['header__col-desc']}>{item.description}</span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className={styles['header__mobile-drawer']} role="dialog" aria-label="Mobile menu">
          <div className={styles['header__mobile-scroll']}>
            {['Product', 'Solutions', 'Resources'].map((section) => {
              const isOpen = mobileExpanded === section;
              const menuData = NAV_MENUS[section];
              return (
                <div key={section} className={styles['header__mobile-group']}>
                  <button
                    type="button"
                    className={styles['header__mobile-trigger']}
                    aria-expanded={isOpen}
                    onClick={() => setMobileExpanded(isOpen ? null : section)}
                  >
                    <span>{section}</span>
                    <ChevronDownIcon size={16} rotated={isOpen} />
                  </button>
                  {isOpen && (
                    <div className={styles['header__mobile-sublist']}>
                      {menuData.type === 'mega-product'
                        ? menuData.products.map((prod) => (
                            <button
                              key={prod.id}
                              type="button"
                              className={styles['header__mobile-subitem']}
                              onClick={() => handleItemNavigate(prod)}
                            >
                              <span>{prod.title}</span>
                              <span className={styles['header__mobile-subdesc']}>
                                {prod.description}
                              </span>
                            </button>
                          ))
                        : menuData.columns.flatMap((c) =>
                            c.items.map((item) => (
                              <button
                                key={`${c.heading}-${item.title}`}
                                type="button"
                                className={styles['header__mobile-subitem']}
                                onClick={() => handleItemNavigate(item)}
                              >
                                <span>{item.title}</span>
                                <span className={styles['header__mobile-subdesc']}>
                                  {item.description}
                                </span>
                              </button>
                            ))
                          )}
                    </div>
                  )}
                </div>
              );
            })}

            <button
              type="button"
              className={styles['header__mobile-link']}
              onClick={() => {
                setMobileOpen(false);
                onOpenAuth('pricing');
              }}
            >
              <span>Pricing</span>
              <ArrowRightIcon size={16} />
            </button>
            <button
              type="button"
              className={styles['header__mobile-link']}
              onClick={() => {
                setMobileOpen(false);
                onOpenAuth('sales');
              }}
            >
              <span>Talk to sales</span>
              <ArrowRightIcon size={16} />
            </button>
          </div>

          <div className={styles['header__mobile-footer']}>
            <button
              type="button"
              className={styles['header__mobile-btn-login']}
              onClick={() => {
                setMobileOpen(false);
                onOpenAuth('login');
              }}
            >
              Log In
            </button>
            <button
              type="button"
              className={styles['header__mobile-btn-signup']}
              onClick={() => {
                setMobileOpen(false);
                onOpenBooking();
              }}
            >
              Get started for free
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
