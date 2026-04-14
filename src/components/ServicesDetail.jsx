import { useState } from 'react';
import styles from './ServicesDetail.module.css';

/* ── Financial Visuals ── */

function AccountingVisual() {
  return (
    <div className={styles.visualCard}>
      <div className={styles.vcHeader}>
        <span className={styles.vcTitle}>Financial Summary</span>
        <span className={styles.vcBadge}>Q4 2025</span>
      </div>
      <div className={styles.popupInner}>
        <div className={styles.popupLeft}>
          <img src="/images/profile1.png" alt="James Carter" className={styles.popupProfileImg} loading="lazy" decoding="async" />
          <p className={styles.popupName}>James Carter</p>
          <p className={styles.popupRole}>Entrepreneur</p>
        </div>
        <div className={styles.popupRight}>
          <p className={styles.popupSectionLabel}>Income</p>
          {[
            { label: 'Products',      val: '$2,503.00' },
            { label: 'Subscriptions', val: '$3,810.00' },
          ].map((r) => (
            <div key={r.label} className={styles.popupRow}>
              <span className={styles.popupRowLabel}>{r.label}</span>
              <span className={styles.popupRowVal}>{r.val}</span>
            </div>
          ))}
          <div className={styles.popupDivider} />
          <p className={styles.popupSectionLabel}>Expenses</p>
          {[
            { label: 'Salary',    val: '-$2,000.00' },
            { label: 'Benefits',  val: '-$830.00'   },
            { label: 'Insurance', val: '-$250.00'   },
          ].map((r) => (
            <div key={r.label} className={styles.popupRow}>
              <span className={styles.popupRowLabel}>{r.label}</span>
              <span className={`${styles.popupRowVal} ${styles.red}`}>{r.val}</span>
            </div>
          ))}
          <div className={styles.popupDivider} />
          <div className={styles.popupRow}>
            <span className={styles.popupTotal}>Gross Profit / Loss</span>
            <span className={`${styles.popupTotal} ${styles.red}`}>-$3,080.00</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function TaxVisual() {
  const steps = ['Start', 'Screen', 'Prepare', 'File', 'Done'];
  return (
    <div className={styles.visualCard}>
      <div className={styles.vcHeader}>
        <span className={styles.vcTitle}>Tax Return Progress</span>
        <span className={styles.vcBadge}>FY 2025</span>
      </div>
      <div className={styles.popupInner}>
        <div className={styles.popupLeft}>
          <img src="/images/profile2.png" alt="Luke Harrison" className={styles.popupProfileImg} loading="lazy" decoding="async" />
          <p className={styles.popupName}>Luke Harrison</p>
          <p className={styles.popupRole}>Realtor</p>
        </div>
        <div className={styles.popupRight}>
          <p className={styles.taxCardTitle}>Annual Tax Return</p>
          <p className={styles.taxCardSub}>Your Tax Return Has Been Filed</p>
          <div className={styles.stepsRow}>
            {steps.map((s, i) => (
              <div key={s} className={styles.stepItem}>
                <div className={`${styles.stepDot} ${i < 3 ? styles.done : i === 3 ? styles.active : i === 4 ? styles.doneLast : ''}`}>
                  {(i <= 4) ? (
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12"/>
                    </svg>
                  ) : ''}
                </div>
                {i < steps.length - 1 && <div className={`${styles.stepLine} ${i <= 3 ? styles.doneLine : ''}`} />}
                <span className={`${styles.stepLabel} ${i === 3 ? styles.activeLabel : ''}`}>{s}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function BookkeepingVisual() {
  return (
    <div className={styles.visualCard}>
      <div className={styles.vcHeader}>
        <span className={styles.vcTitle}>Weekly Expenses</span>
        <span className={styles.vcBadge}>Week 12</span>
      </div>
      <div className={styles.popupInner}>
        <div className={styles.popupLeft}>
          <img src="/images/profile3.png" alt="Tiana Ellis" className={styles.popupProfileImg} loading="lazy" decoding="async" />
          <p className={styles.popupName}>Tiana Ellis</p>
          <p className={styles.popupRole}>Freelancer</p>
        </div>
        <div className={styles.popupRight}>
          <p className={styles.popupSectionLabel}>Weekly Expense</p>
          <table className={styles.expTable}>
            <thead>
              <tr>
                <th></th>
                <th>Total</th>
                <th>Get Back</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Phone</td>
                <td>$100</td>
                <td>$70</td>
              </tr>
              <tr>
                <td>Internet</td>
                <td>$50</td>
                <td>$35</td>
              </tr>
              <tr className={styles.totalRow}>
                <td><strong>TOTAL</strong></td>
                <td><strong>$150</strong></td>
                <td><strong>$70</strong></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function PayrollContent() {
  return (
    <div className={styles.popupRight}>
      <p className={styles.popupSectionLabel}>Last Payroll Run</p>
      <p className={styles.payrollBigNum}>$1,118.88</p>
      {/*<p className={styles.payrollPeriod}>Reporting Period: Oct 7, 2022 – Oct 13, 2022</p>*/}
      {[
        { label: 'Reporting Period',val: 'Oct 7, 2025 – Oct 13, 2025' },
        { label: 'Company Debt',    val: '$1,118.88' },
        { label: 'Gross Pay',       val: '$960.00'   },
        { label: 'Employer Taxes',  val: '$138.48'   },
        { label: 'Employee Taxes',  val: '$138.48'   },
        { label: 'Net Pay',         val: '$821.52'   },
      ].map((r) => (
        <div key={r.label} className={styles.popupRow}>
          <span className={styles.popupRowLabel}>{r.label}</span>
          <span className={styles.popupRowVal}>{r.val}</span>
        </div>
      ))}
    </div>
  );
}

function PayrollVisual() {
  return (
    <div className={styles.visualCard}>
      <div className={styles.vcHeader}>
        <span className={styles.vcTitle}>Payroll Run</span>
        <span className={styles.vcBadge}>Oct 2025</span>
      </div>
      <div className={styles.popupInner}>
        <div className={styles.popupLeft}>
          <img src="/images/profile4.png" alt="Kiana Roberts" className={styles.popupProfileImg} loading="lazy" decoding="async" />
          <p className={styles.popupName}>Kiana Roberts</p>
          <p className={styles.popupRole}>IT Services</p>
        </div>
        <PayrollContent />
      </div>
    </div>
  );
}

function CFOVisual() {
  const kpis = [
    { label: 'Revenue',          val: '$33.5',  trend: '+7.2%',  up: true  },
    { label: 'ROI',              val: '20.1%',  trend: '+5%',    up: true  },
    { label: 'Avg Profit Margin',val: '11.5%',  trend: '+1.1',   up: true  },
    { label: 'CAC',              val: '$1,325', trend: '-7.2%',  up: false },
  ];
  const revBars = [40, 55, 48, 70, 62, 85, 90];
  return (
    <div className={styles.visualCard}>
      <div className={styles.vcHeader}>
        <span className={styles.vcTitle}>Financial Dashboard</span>
        <span className={styles.vcBadge}>FY 2025</span>
      </div>
      <div className={styles.popupInner}>
        <div className={styles.popupLeft}>
          <img src="/images/profile5.png" alt="Tariq Al Dhaheri" className={styles.popupProfileImg} loading="lazy" decoding="async" />
          <p className={styles.popupName}>Tariq Al Dhaheri</p>
          <p className={styles.popupRole}>Hotelier</p>
        </div>
        <div className={styles.popupRight}>
          {/* Mini Revenue Bar Chart */}
          <div className={styles.miniChartWrap}>
            <span className={styles.miniChartLabel}>Revenue Over Time</span>
            <div className={styles.miniBarChart}>
              {revBars.map((h, i) => (
                <div key={i} className={styles.miniBar} style={{ height: `${h}%` }} />
              ))}
            </div>
          </div>
          {/* KPI Cards */}
          <div className={styles.kpiGrid}>
            {kpis.map((k) => (
              <div key={k.label} className={styles.kpiCard}>
                <span className={styles.kpiVal}>{k.val}</span>
                <span className={styles.kpiLabel}>{k.label}</span>
                <span className={`${styles.kpiTrend} ${k.up ? styles.green : styles.red}`}>
                  {k.up ? '▲' : '▼'} {k.trend}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Services Data ── */
const services = [
  {
    // tag: 'Core Service',
    title: 'Accounting',
    desc: 'Accurate and reliable accounting services to manage your books, track expenses, ensure compliance, and support smart financial decisions—so you can focus on growing your business.',
    visual: <AccountingVisual />,
    // profile: { img: '/images/profile1.png', name: 'James Carter', role: 'Entrepreneur' },
  },
  {
    // tag: 'Tax Services',
    title: 'Business Tax',
    desc: 'Expert tax planning, preparation, and filing services to help your business stay compliant, reduce liabilities, and maximize savings.',
    visual: <TaxVisual />,
    // profile: { img: '/images/profile2.png', name: 'Luke Harrison', role: 'Realtor', popupType: 'tax' },
  },
  {
    // tag: 'Record Keeping',
    title: 'Bookkeeping',
    desc: 'Accurate and timely bookkeeping to track your income, expenses, and financial records — so you can focus on growing your business while we keep your books in perfect order.',
    visual: <BookkeepingVisual />,
    // profile: { img: '/images/profile3.png', name: 'Tiana Ellis', role: 'Freelancer', popupType: 'bookkeeping' },
  },
  {
    // tag: 'HR & Compliance',
    title: 'Payroll',
    desc: 'Accurately process employee salaries, taxes, and deductions on time, every time — ensuring full compliance and smooth payroll operations.',
    visual: <PayrollVisual />,
    // profile: { img: '/images/profile4.png', name: 'Kiana Roberts', role: 'IT Services', popupType: 'payroll' },
  },
  {
    // tag: 'Executive Advisory',
    title: 'CFO Services',
    desc: 'Strategic financial leadership to help manage cash flow, optimize profitability, ensure compliance, and guide business growth through data-driven insights and planning.',
    visual: <CFOVisual />,
    // profile: { img: '/images/profile5.png', name: 'Tariq Al Dhaheri', role: 'Hotelier', popupType: 'cfo' },
  },
];

function CFOPopupContent() {
  const kpis = [
    { label: 'Revenue',           val: '$33.5',  trend: '+7.2%', up: true  },
    { label: 'ROI',               val: '20.1%',  trend: '+5%',   up: true  },
    { label: 'Avg Profit Margin', val: '11.5%',  trend: '+1.1',  up: true  },
    { label: 'CAC',               val: '$1,325', trend: '-7.2%', up: false },
  ];
  const revBars = [40, 55, 48, 70, 62, 85, 90];
  return (
    <div className={styles.popupRight}>
      <div className={styles.miniChartWrap}>
        <span className={styles.miniChartLabel}>Revenue Over Time</span>
        <div className={styles.miniBarChart}>
          {revBars.map((h, i) => (
            <div key={i} className={styles.miniBar} style={{ height: `${h}%` }} />
          ))}
        </div>
      </div>
      <div className={styles.kpiGrid}>
        {kpis.map((k) => (
          <div key={k.label} className={styles.kpiCard}>
            <span className={styles.kpiVal}>{k.val}</span>
            <span className={styles.kpiLabel}>{k.label}</span>
            <span className={`${styles.kpiTrend} ${k.up ? styles.green : styles.red}`}>
              {k.up ? '▲' : '▼'} {k.trend}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function BookkeepingPopupContent() {
  return (
    <div className={styles.popupRight}>
      <p className={styles.popupSectionLabel}>Weekly Expense</p>
      <table className={styles.expTable}>
        <thead>
          <tr>
            <th></th>
            <th>Total</th>
            <th>Get Back</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Phone</td>
            <td>$100</td>
            <td>$70</td>
          </tr>
          <tr>
            <td>Internet</td>
            <td>$50</td>
            <td>$35</td>
          </tr>
          <tr className={styles.totalRow}>
            <td><strong>TOTAL</strong></td>
            <td><strong>$150</strong></td>
            <td><strong>$70</strong></td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

function TaxPopupContent() {
  const steps = ['Start', 'Screen', 'Prepare', 'File', 'Done'];
  return (
    <div className={styles.popupRight}>
      <p className={styles.popupTaxTitle}>Annual Tax Return</p>
      <p className={styles.popupTaxSub}>Your Tax Return Has Been Filed</p>
      <div className={styles.popupStepsRow}>
        {steps.map((s, i) => (
          <div key={s} className={styles.stepItem}>
            <div className={`${styles.stepDot} ${i < 4 ? styles.done : styles.doneLast}`}>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12"/>
              </svg>
            </div>
            {i < steps.length - 1 && <div className={`${styles.stepLine} ${styles.doneLine}`} />}
            <span className={styles.stepLabel}>{s}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function ProfilePopup({ profile, onClose }) {
  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.popup} onClick={(e) => e.stopPropagation()}>
        <button className={styles.popupClose} onClick={onClose}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
          </svg>
        </button>

        <div className={styles.popupInner}>
          {/* Left – Profile */}
          <div className={styles.popupLeft}>
            <img src={profile.img} alt={profile.name} className={styles.popupProfileImg} loading="lazy" decoding="async" />
            <p className={styles.popupName}>{profile.name}</p>
            <p className={styles.popupRole}>{profile.role}</p>
          </div>

          {/* Right – Dynamic Content */}
          {profile.popupType === 'tax' ? (
            <TaxPopupContent />
          ) : profile.popupType === 'bookkeeping' ? (
            <BookkeepingPopupContent />
          ) : profile.popupType === 'payroll' ? (
            <PayrollContent />
          ) : profile.popupType === 'cfo' ? (
            <CFOPopupContent />
          ) : (
            <div className={styles.popupRight}>
              <p className={styles.popupSectionLabel}>Income</p>
              {[
                { label: 'Products',      val: '$2,503.00' },
                { label: 'Subscriptions', val: '$3,810.00' },
              ].map((r) => (
                <div key={r.label} className={styles.popupRow}>
                  <span className={styles.popupRowLabel}>{r.label}</span>
                  <span className={styles.popupRowVal}>{r.val}</span>
                </div>
              ))}
              <div className={styles.popupDivider} />
              <p className={styles.popupSectionLabel}>Expenses</p>
              {[
                { label: 'Salary',    val: '-$2,000.00' },
                { label: 'Benefits',  val: '-$830.00'   },
                { label: 'Insurance', val: '-$250.00'   },
              ].map((r) => (
                <div key={r.label} className={styles.popupRow}>
                  <span className={styles.popupRowLabel}>{r.label}</span>
                  <span className={`${styles.popupRowVal} ${styles.red}`}>{r.val}</span>
                </div>
              ))}
              <div className={styles.popupDivider} />
              <div className={styles.popupRow}>
                <span className={styles.popupTotal}>Gross Profit / Loss</span>
                <span className={`${styles.popupTotal} ${styles.red}`}>-$3,080.00</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function ServicesDetail() {
  const [activeProfile, setActiveProfile] = useState(null);

  return (
    <section className={styles.section} id="services-detail">
      <div className="container">

        <div className={styles.header}>
<h2 className="section-title anim anim-fade-up anim-d1">
            HOLISTIC FINANCIAL SUPPORT, TAILORED TO YOUR BUSINESS
          </h2>
          <p className="section-sub anim anim-fade-up anim-d2">
            Every service is designed to give your business a clear financial edge —
            from day-to-day operations to long-term strategic growth.
          </p>
        </div>

        <div className={styles.rows}>
          {services.map((s, i) => (
            <div key={s.title} className={`${styles.row} ${i % 2 === 1 ? styles.reverse : ''}`}>
              <div className={`${styles.textCol} anim ${i % 2 === 1 ? 'anim-slide-right' : 'anim-slide-left'}`}>
                <span className={styles.serviceTag}>{s.tag}</span>
                <h3 className={styles.serviceTitle}>{s.title}</h3>
                <p className={styles.serviceDesc}>{s.desc}</p>
                {s.profile && (
                  <div className={styles.profileRow} onClick={() => setActiveProfile(s.profile)} style={{ cursor: 'pointer' }}>
                    <img src={s.profile.img} alt={s.profile.name} className={styles.profileAvatar} loading="lazy" decoding="async" />
                    <div>
                      <p className={styles.profileName}>{s.profile.name}</p>
                      <p className={styles.profileRole}>{s.profile.role}</p>
                    </div>
                  </div>
                )}
              </div>
              <div className={`${styles.visualCol} anim ${i % 2 === 1 ? 'anim-slide-left' : 'anim-slide-right'}`}>
                {s.visual}
              </div>
            </div>
          ))}
        </div>

      </div>

      {activeProfile && (
        <ProfilePopup profile={activeProfile} onClose={() => setActiveProfile(null)} />
      )}
    </section>
  );
}
