import styles from './CTA.module.css';

export default function CTA() {
  return (
    <section className={styles.section} id="contact">
      <div className={`container ${styles.inner}`}>
        <span className={`${styles.tag} anim anim-fade-up`}>Get Started Today</span>
        <h2 className={`${styles.heading} anim anim-fade-up anim-d1`}>
          Let's Get Started<br />
          <em className={styles.accent}>
            Your Needs and Our Services Are a Match
          </em>
        </h2>
        <p className={`${styles.sub} anim anim-fade-up anim-d2`}>
          Schedule your free consultation and discover how we can transform your
          financial operations — starting this week.
        </p>
        <div className={`${styles.actions} anim anim-fade-up anim-d3`}>
          <a href="#" className="btn btn-white btn-lg">Schedule Free Consultation</a>
          <a href="#" className="btn btn-outline btn-lg">Download Our Guide</a>
        </div>
      </div>
    </section>
  );
}
