import styles from './TaxSupport.module.css';

const cards = [
  {
    icon: (
      <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2L3 7v5c0 5.25 3.75 10.15 9 11.35C17.25 22.15 21 17.25 21 12V7z"/>
        <path d="M9 12l2 2 4-4"/>
      </svg>
    ),
    title: 'Audit Support',
    desc: 'If you receive a notice from the IRS or state tax authorities, our experts will guide you through the next steps and provide the support you need to respond confidently.',
    points: ['IRS & state notice handling', 'Expert representation', 'Step-by-step guidance'],
  },
  {
    icon: (
      <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="8" r="6"/>
        <path d="M9 8l2 2 4-4"/>
        <path d="M6.5 17.5L5 22l7-2 7 2-1.5-4.5"/>
      </svg>
    ),
    title: 'Accuracy Guarantee',
    desc: 'We stand firmly behind our tax experts and preparation services. If any errors are found in your business tax filing, we’ll promptly correct them and cover any resulting penalties and interest.',
    points: ['Error-free filing promise', 'Penalty & interest coverage', 'Full correction at no cost'],
  },
];

export default function TaxSupport() {
  return (
    <section className={styles.section} id="tax">
      <div className="container">
<h2 className="section-title anim anim-fade-up anim-d1">
          Ensure Accuracy and Peace of Mind<br />This Tax Season
        </h2>
        <p className="section-sub anim anim-fade-up anim-d2">
          With Accountancy managing your filings, you can be confident that every
          number is right — and protected if questions arise.
        </p>

        <div className={styles.grid}>
          {cards.map((c, i) => (
            <div
              key={c.title}
              className={`${styles.card} anim ${i === 0 ? 'anim-slide-left' : 'anim-slide-right'}`}
              style={{ transitionDelay: `${0.1 + i * 0.15}s` }}
            >
              <div className={styles.iconWrap}>
                {c.icon}
              </div>
              <h3 className={styles.cardTitle}>{c.title}</h3>
              <p className={styles.cardDesc}>{c.desc}</p>
              <ul className={styles.points}>
                {c.points.map((p) => (
                  <li key={p} className={styles.point}>
                    <span className={styles.check}>
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12"/>
                      </svg>
                    </span>
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
