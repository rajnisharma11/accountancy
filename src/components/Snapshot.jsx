import styles from './Snapshot.module.css';

const lineItems = [
  { color: '#10B981', name: 'Net Profit / Loss',  sub: 'After all deductions', amount: '$3,233.00',   cls: 'green' },
  { color: '#F97316', name: 'Gross Profit / Loss', sub: 'Before expenses',      amount: '$2,503.00',   cls: 'pos'   },
  { color: '#EF4444', name: 'Salary',              sub: 'Employee compensation', amount: '–$2,000.00', cls: 'neg'   },
  { color: '#8B5CF6', name: 'Benefits',            sub: 'Health & retirement',   amount: '–$830.00',   cls: 'neg'   },
  { color: '#F59E0B', name: 'Insurance',           sub: 'Business coverage',     amount: '–$250.00',   cls: 'neg'   },
];

const chartHeights = [45, 62, 38, 78, 55, 90, 42, 68, 82, 74, 95, 58];
const chartColors  = [0,1,0,0,1,1,0,0,1,0,1,0]; // 1=emerald

const stats = [
  { label: 'Clients Served', val: '300+', green: true },
  { label: 'Tax Returns Filed', val: '1,800+', green: false },
  { label: 'Years Experience', val: '15+', green: false },
  { label: 'Avg. Savings', val: '$42k', green: true },
];

export default function Snapshot() {
  return (
    <section className={styles.section} id="snapshot">
      <div className="container">
        <span className="section-tag">Financial Dashboard</span>
        <h2 className="section-title">Real-Time Financial Snapshot</h2>
        <p className="section-sub">
          A live view of your business health — profit, payroll, and expenses,
          all in one clean interface.
        </p>

        <div className={styles.grid}>

          {/* ── Dashboard card ── */}
          <div className={styles.dashCard}>
            <div className={styles.dashHeader}>
              <h4 className={styles.dashTitle}>💼 Profit & Loss Statement</h4>
              <span className={styles.dashPeriod}>Q4 · 2024</span>
            </div>

            <div className={styles.items}>
              {lineItems.map((item) => (
                <div key={item.name} className={styles.row}>
                  <div className={styles.rowLeft}>
                    <span className={styles.dot} style={{ background: item.color }} />
                    <div>
                      <div className={styles.rowName}>{item.name}</div>
                      <div className={styles.rowSub}>{item.sub}</div>
                    </div>
                  </div>
                  <div className={`${styles.amount} ${styles[item.cls]}`}>{item.amount}</div>
                </div>
              ))}
            </div>

            {/* Bar chart */}
            <div className={styles.chartWrap}>
              <div className={styles.chartLabel}>Monthly Trend</div>
              <div className={styles.chartBars}>
                {chartHeights.map((h, i) => (
                  <div
                    key={i}
                    className={styles.cbar}
                    style={{
                      height: `${h}%`,
                      background: chartColors[i]
                        ? 'linear-gradient(180deg,#10B981,#059669)'
                        : 'linear-gradient(180deg,#3B82F6,#2563EB)',
                      opacity: h < 42 ? 0.4 : 1,
                    }}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* ── Right column ── */}
          <div className={styles.right}>
            {/* Testimonial */}
            <div className={styles.testimonial}>
              <div className={styles.stars}>★★★★★</div>
              <p className={styles.quote}>
                "Accurate and reliable accounting services to manage your books.
                The team at Accountancy has completely transformed how I view my
                financials — clear, actionable, and always on time."
              </p>
              <div className={styles.author}>
                <span className={styles.avatar} style={{ background: 'linear-gradient(135deg,#2563EB,#1d4ed8)' }}>JC</span>
                <div>
                  <div className={styles.authorName}>James Carter</div>
                  <div className={styles.authorTitle}>Entrepreneur & Founder</div>
                </div>
              </div>
            </div>

            {/* Stats grid */}
            <div className={styles.statsCard}>
              {stats.map((s) => (
                <div key={s.label} className={styles.statItem}>
                  <div className={styles.statLabel}>{s.label}</div>
                  <div className={`${styles.statVal} ${s.green ? styles.green : ''}`}>{s.val}</div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
