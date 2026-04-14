import styles from './About.module.css';

export default function About() {
  return (
    <section className={styles.section} id="about">
      {/* Decorative blobs */}
      <div className={styles.blob1} />
      <div className={styles.blob2} />
      <div className={styles.gridPattern} />

      <div className={`container ${styles.inner}`}>
        <div className={styles.grid}>

          {/* Left */}
          <div className={`${styles.left} anim anim-fade-up`}>
            <div>
              <h1 className={styles.heading}>About Us</h1>
              <div className={styles.headingBar} />
            </div>
            <p className={styles.subtitle}>
              Empowering Your Business with Clarity, Compliance &amp; Confidence
            </p>
            <p className={styles.para}>
              At <span className={styles.brand}>The Convoke</span>, we don’t just manage numbers — we fuel smarter decisions. 
              We’re a specialized financial accounting and business process outsourcing partner helping global businesses 
              streamline their operations, gain financial clarity, and scale without friction.
            </p>
            <p className={styles.para}>
              Whether you're in real estate, eCommerce, healthcare, manufacturing, technology, or financial services — we tailor our solutions to your industry's specific needs.
            </p>
          </div>

          {/* Right */}
          <div className={`${styles.right} anim anim-slide-right`} style={{ transitionDelay: '.2s' }}>
            <div className={styles.imgWrapper}>
              <img
                src="/images/about.jpg"
                alt="About The Convoke"
                className={styles.img}
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
