import styles from './Team.module.css';

const members = [
  { initials: 'SR', name: 'Sarah Reynolds', role: 'Senior Accountant · CPA',  bg: 'linear-gradient(135deg,#2563EB,#1d4ed8)' },
  { initials: 'MK', name: 'Marcus Klein',   role: 'Tax Strategy Lead',         bg: 'linear-gradient(135deg,#8b5cf6,#6d28d9)' },
  { initials: 'JP', name: 'Julia Park',     role: 'CFO Advisor',               bg: 'linear-gradient(135deg,#10B981,#059669)' },
];

const features = [
  'Automated Bookkeeping & Reporting',
  'Payroll Processing & Compliance',
  'Tax Filing & Audit Support',
  'Strategic CFO Advisory',
  'Real-Time Financial Dashboard',
];

export default function Team() {
  return (
    <section className={styles.section} id="team">
      <div className="container">
        <span className="section-tag">Our Team</span>
        <h2 className="section-title">Your Dedicated Finance Team</h2>
        <p className="section-sub">
          No more worrying solo — access a full team of seasoned finance experts
          ready to work as an extension of your business.
        </p>

        <div className={styles.grid}>
          {/* Dark navy card */}
          <div className={styles.darkCard}>
            <div className={styles.darkTag}>Finance Specialists</div>
            <h3 className={styles.darkTitle}>Your Dedicated Finance Team</h3>
            <p className={styles.darkDesc}>
              No more worrying solo — access a full team of seasoned finance
              experts. Each member brings deep domain knowledge and works
              collaboratively to give your business a complete financial view.
            </p>
            <div className={styles.members}>
              {members.map((m) => (
                <div key={m.initials} className={styles.memberRow}>
                  <span className={styles.memberAvatar} style={{ background: m.bg }}>
                    {m.initials}
                  </span>
                  <div className={styles.memberInfo}>
                    <div className={styles.memberName}>{m.name}</div>
                    <div className={styles.memberRole}>{m.role}</div>
                  </div>
                  <span className={styles.activeBadge}>Active</span>
                </div>
              ))}
            </div>
          </div>

          {/* Light card */}
          <div className={styles.lightCard}>
            <div className={styles.lightIcon}>🔗</div>
            <h3 className={styles.lightTitle}>All-In-One Solution</h3>
            <p className={styles.lightDesc}>
              The tools, technology, and team you need to drive your business —
              we've got you covered! From bookkeeping to strategic CFO advisory,
              every financial function is handled under one roof.
            </p>
            <div className={styles.featureList}>
              {features.map((f) => (
                <div key={f} className={styles.featureItem}>
                  <span className={styles.checkIcon}>✓</span>
                  {f}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
