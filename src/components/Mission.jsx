import styles from './Mission.module.css';

const IconQuote = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z"/>
    <path d="M5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z"/>
  </svg>
);

const IconTarget = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/>
    <circle cx="12" cy="12" r="6"/>
    <circle cx="12" cy="12" r="2"/>
  </svg>
);

export default function Mission() {
  return (
    <section className={styles.section}>
      <div className={`container ${styles.inner}`}>
        <div className={`${styles.card} anim anim-fade-up`}>
          <div className={styles.quoteIcon}><IconQuote /></div>
          <div className={styles.content}>
            <div className={styles.targetIcon}><IconTarget /></div>
            <h2 className={styles.heading}>Our Mission</h2>
            <p className={styles.text}>
              “To be the most trusted and financial partner for forword-thinking businesses worldwide.”
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
