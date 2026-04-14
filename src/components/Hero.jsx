import { Link } from 'react-router-dom';
import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.bgDeco1} />
      <div className={styles.bgDeco2} />

      <div className={styles.inner}>

        {/* ══════════ LEFT COLUMN ══════════ */}
        <div className={styles.left}>

          {/* 2 — tagline uppercase */}
          <div className={`${styles.tagline} ${styles.animFadeUp}`}>
            <span className={styles.taglineDot} />
            You Focus On Growth — While We Align Your Finances
          </div>

          {/* 3 — main heading */}
          <h1 className={`${styles.headline} ${styles.animFadeUp} ${styles.d1}`}>
            YOUR STRATEGIC {' '}
            <span className={styles.headlineSpan}>FINANCIAL PARTNER</span>
          </h1>

          {/* 4 — subtext */}
          <p className={`${styles.desc} ${styles.animFadeUp} ${styles.d2}`}>
            We help businesses gain clarity and control over their finances
            strategically, enabling them to achieve scalable growth.
          </p>

          {/* 5 — CTA buttons */}
          <div className={`${styles.actions} ${styles.animFadeUp} ${styles.d3}`}>
            <Link to="/contact" className={styles.btnNavy}>
              Book Your Free Financial Audit Today
            </Link>
          </div>

          {/* 6 — Below button image (mobile only) */}
          <div className={styles.mobileImg}>
            <img
              src="/images/ann-home.png"
              alt="Ann Home"
              className={styles.mobileImgEl}
              fetchpriority="high"
              loading="eager"
            />
          </div>

        </div>

        {/* ══════════ RIGHT COLUMN – Image ══════════ */}
        <div className={styles.right}>
          <div className={styles.imgWrapper}>
            <img
              src="/images/ann-home.png"
              alt="Financial Dashboard"
              className={`${styles.heroImg} ${styles.animBounce} ${styles.d5}`}
              fetchpriority="high"
              loading="eager"
            />
          </div>
        </div>

      </div>
    </section>
  );
}
