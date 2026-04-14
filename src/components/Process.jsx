import styles from './Process.module.css';

const steps = [
  {
    num: 1,
    title: "Let's Assess Our Compatibility",
    desc: "Let's learn more about you and your business to see how we can support your goals.",
    btn: "LET'S GET STARTED",
    img: '/images/process1.png',
    caption: 'Your Needs and Our <br/> Services are a <br/> Match! Let’s Set You <br/> Up For Success!',
    reverse: false,
  },
  {
    num: 2,
    title: "Set Your Growth Journey On The Right Trajectory",
    desc: "Our team of experts will warmly welcome you and help you set up your accounting and bookkeeping services — freeing you from financial burdens so you can focus on growing your business.",
    img: '/images/process2.png',
    caption: 'We Have Set Up <br/>Your System',
    reverse: true,
  },
  {
    num: 3,
    title: "Do More Of What Drives You – Leave The Books To Us",
    desc: "Turn your time and tax savings into progress — with your bookkeeping and taxes in trusted hands.",
    img: '/images/process3.png',
    caption: 'Quarterly Taxes',
    reverse: false,
  },
];

export default function Process() {
  return (
    <section className={styles.section} id="process">

      {/* bg glow */}
      <div className={styles.bgGlow} />

      <div className="container">

        {/* ── Header ── */}
        <div className={styles.header}>
<h2 className="section-title anim anim-fade-up anim-d1">
            Sit Back And Relax, While We Take Care Of Your Business
          </h2>
          <div className={`${styles.headingBar} anim anim-fade-up anim-d2`} />
        </div>

        {/* ── Steps ── */}
        <div className={styles.steps}>
          {steps.map((s, i) => (
            <div
              key={s.num}
              className={`${styles.step} ${s.reverse ? styles.stepReverse : ''}`}
            >

              {/* ── Text col ── */}
              <div
                className={`${styles.textCol} anim ${s.reverse ? 'anim-slide-right' : 'anim-slide-left'}`}
                style={{ transitionDelay: `${0.1 + i * 0.05}s` }}
              >
                {/* number + dashed line */}
                <div className={styles.numRow}>
                  <div className={`${styles.circle} anim anim-fade-up`} style={{ transitionDelay: `${0.2 + i * 0.05}s` }}>{s.num}</div>
                  <div className={styles.dashedLine} />
                </div>

                <div className={styles.textBody}>
                  <h3 className={styles.stepTitle}>{s.title}</h3>
                  <p className={styles.stepDesc}>{s.desc}</p>
                  {s.btn && (
                    <a href="#contact" className={styles.stepBtn}>{s.btn}</a>
                  )}
                </div>
              </div>

              {/* ── Image col ── */}
              <div
                className={`${styles.imgCol} anim ${s.reverse ? 'anim-slide-left' : 'anim-slide-right'}`}
                style={{ transitionDelay: `${0.15 + i * 0.05}s` }}
              >
                {/* decorative offset border */}
                <div className={`${styles.offsetBorder} ${s.reverse ? styles.offsetLeft : styles.offsetRight}`} />

                <div className={styles.imgWrap}>
                  <img src={s.img} alt={s.caption} className={styles.img} loading="lazy" decoding="async" />
                  {/* dark gradient overlay */}
                  <div className={styles.imgOverlay} />
                  {/* floating caption */}
                  <div className={styles.caption}>
                    <span className={styles.pulseDot} />
                    <span className={styles.captionText} dangerouslySetInnerHTML={{ __html: s.caption }} />
                  </div>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
