import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import styles from './Header.module.css';

export default function Header() {
  const { pathname } = useLocation();
  const isHome = pathname === '/';
  const [menuOpen, setMenuOpen] = useState(false);

  const close = () => setMenuOpen(false);

  return (
    <header className={styles.header}>
      <div className={styles.inner}>

        {/* Logo */}
        <Link to="/" className={styles.logo} onClick={close}>
          <img src="/images/convoke-logo.png" alt="The Convoke Logo" className={styles.logoImg} />
        </Link>

        {/* Desktop Nav */}
        <nav className={styles.nav}>
          {isHome ? (
            <a href="#about" className={styles.navLink}>About Us</a>
          ) : (
            <Link to="/" className={styles.navLink}>About Us</Link>
          )}
          <Link
            to="/contact"
            className={`${styles.navLink} ${pathname === '/contact' ? styles.navLinkActive : ''}`}
          >
            Contact Us
          </Link>
          <a
            href="https://calendly.com/tconvoke/?timezone=America%2FChicago"
            target="_blank"
            rel="noopener noreferrer"
            className={`${styles.navLink} ${styles.navCta}`}
          >
            Book a Free Consultation
          </a>
        </nav>

        {/* Mobile burger */}
        <button
          className={`${styles.burger} ${menuOpen ? styles.burgerOpen : ''}`}
          aria-label="Menu"
          onClick={() => setMenuOpen(o => !o)}
        >
          <span /><span /><span />
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <nav className={styles.mobileMenu}>
          {isHome ? (
            <a href="#about" className={styles.mobileLink} onClick={close}>About Us</a>
          ) : (
            <Link to="/" className={styles.mobileLink} onClick={close}>About Us</Link>
          )}
          <Link
            to="/contact"
            className={styles.mobileLink}
            onClick={close}
          >
            Contact Us
          </Link>
          <a
            href="https://calendly.com/tconvoke/?timezone=America%2FChicago"
            target="_blank"
            rel="noopener noreferrer"
            className={`${styles.mobileLink} ${styles.mobileCta}`}
            onClick={close}
          >
            Book a Free Consultation
          </a>
        </nav>
      )}
    </header>
  );
}
