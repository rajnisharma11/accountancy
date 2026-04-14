import styles from './Services.module.css';

const services = [
  {
    num: '01',
    title: 'Accounting',
    desc: 'Comprehensive financial reporting, reconciliations, and statements to give you complete clarity on your business performance. We ensure your books are always accurate, up-to-date, and audit-ready.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="3" width="20" height="18" rx="2"/>
        <path d="M8 7h8M8 11h8M8 15h5"/>
      </svg>
    ),
  },
  {
    num: '02',
    title: 'Business Tax',
    desc: 'Strategic tax planning and preparation designed to minimize liability and maximize deductions. We navigate complex tax codes so your business keeps more of what it earns — compliantly and confidently.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2L3 7v5c0 5.25 3.75 10.15 9 11.35C17.25 22.15 21 17.25 21 12V7z"/>
        <path d="M9 12l2 2 4-4"/>
      </svg>
    ),
  },
  {
    num: '03',
    title: 'Bookkeeping',
    desc: 'Accurate day-to-day transaction recording and financial organization, ensuring your records are clean and ready for decisions at any moment.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 19.5A2.5 2.5 0 016.5 17H20"/>
        <path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z"/>
        <path d="M9 7h6M9 11h4"/>
      </svg>
    ),
  },
  {
    num: '04',
    title: 'Payroll',
    desc: 'Fully managed payroll processing — on time, every time. We handle withholdings, direct deposits, and year-end filings so your team gets paid without the headaches.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="5" width="20" height="14" rx="2"/>
        <path d="M2 10h20"/>
        <circle cx="7" cy="15" r="1" fill="currentColor"/>
      </svg>
    ),
  },
  {
    num: '05',
    title: 'CFO Services',
    desc: 'Fractional CFO support — budgeting, forecasting, cash flow management, and investor-ready reporting. Get executive-level financial strategy without the executive-level price tag.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/>
        <polyline points="16 7 22 7 22 13"/>
      </svg>
    ),
  },
];

export default function Services() {
  return (
    <section className={styles.section} id="services">
      <div className="container">

        {/* ── Header ── */}
        <div className={styles.header}>
          <span className="section-tag">What We Do</span>
          <h2 className={styles.heading}>
            HOLISTIC FINANCIAL SUPPORT,TAILORED TO
            <span className={styles.headingAccent}><br /> YOUR BUSINESS</span>
          </h2>
          <p className={styles.sub}>
            From everyday bookkeeping to high-level CFO strategy — every financial
            need your business has, handled with precision and expertise.
          </p>
        </div>

        {/* ── Services Grid ── */}
        <div className={styles.grid}>
          {services.map((s) => (
            <div key={s.num} className={styles.card}>
              <div className={styles.cardTop}>
                <div className={styles.iconBox}>{s.icon}</div>
                <span className={styles.num}>{s.num}</span>
              </div>
              <h3 className={styles.title}>{s.title}</h3>
              <p className={styles.desc}>{s.desc}</p>
              <div className={styles.readMore}>
                Learn more
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </div>
            </div>
          ))}

          {/* CTA Card */}
          <div className={styles.ctaCard}>
            <div className={styles.ctaIcon}>
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"/>
                <path d="M12 8v4l3 3"/>
              </svg>
            </div>
            <h3 className={styles.ctaTitle}>Ready to Get Started?</h3>
            <p className={styles.ctaDesc}>
              Book a free financial audit and let us show you exactly where we can save your business money.
            </p>
            <a href="#contact" className={styles.ctaBtn}>Book Free Audit</a>
          </div>
        </div>

      </div>
    </section>
  );
}
