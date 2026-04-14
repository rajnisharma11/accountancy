import styles from './TrustedBy.module.css';

const logos = [
  { src: '/images/logo1.png', alt: 'Kimpton' },
  { src: '/images/logo2.png', alt: 'Veev' },
  { src: '/images/logo3.png', alt: 'Alice Technologies' },
  { src: '/images/logo4.png', alt: 'Rhone' },
  { src: '/images/logo5.png', alt: 'Meek Realty Group' },
  { src: '/images/logo6.png', alt: 'Kosterina' },
  { src: '/images/logo7.png', alt: 'House of Gristle' },
  { src: '/images/logo8.png', alt: 'Core Spaces' },
  { src: '/images/logo9.png', alt: 'Daydream' },
];

export default function TrustedBy() {
  return (
    <section className={styles.section}>

      {/* ── Heading ── */}
     <h2 className={`${styles.title} anim anim-fade-up`}>
        TRUSTED BY OVER <span className={styles.redNum}>300+ COMPANIES</span>
      </h2>

      {/* ── Logo grid 3×3 ── */}
      <div className={styles.grid}>
        {logos.map((logo, i) => (
          <div key={logo.alt} className={`${styles.card} anim anim-fade-up`} style={{ transitionDelay: `${i * 0.07}s` }}>
            <img src={logo.src} alt={logo.alt} className={styles.logo} loading="lazy" decoding="async" />
          </div>
        ))}
      </div>

    </section>
  );
}
