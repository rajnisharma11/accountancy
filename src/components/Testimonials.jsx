import { useState } from 'react';
import styles from './Testimonials.module.css';

const testimonials = [
  {
    img: '/images/testimonial1.png',
    name: 'Ava Thompson',
    role: 'eCommerce',
    quote: "\"The Convoke helped me get better control over my cash flow and payment cycles. Running an eCommerce business can get messy with multiple transactions, but their team made everything structured and easy to track. It's saved me a lot of time and stress.\"",
  },
  {
    img: '/images/testimonial2.png',
    name: 'Nathan Scott',
    role: 'Realtor',
    quote: "\"In real estate, managing finances across multiple deals can be overwhelming. The Convoke helped me organize everything\u2014from commission tracking to tax planning. Now I can focus more on closing deals instead of worrying about the numbers.\"",
  },
  {
    img: '/images/testimonial3.png',
    name: 'Ethan Brooks',
    role: 'Hotelier',
    quote: "\"The hospitality industry has constant cash movement, and it was hard to keep everything aligned. The Convoke brought clarity to our financial operations and helped us improve our budgeting. It's made a noticeable difference in our overall efficiency.\"",
  },
  {
    img: '/images/testimonial4.png',
    name: 'Lily Collins',
    role: 'Marketer',
    quote: "\"As a marketer, I never paid much attention to financial planning until things started getting unstructured. The Convoke guided me in managing my income, expenses, and taxes properly. It's simple, practical, and actually useful for someone in a creative field like mine.\"",
  },
];

const QuoteIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24"
    fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z" />
    <path d="M5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z" />
  </svg>
);

export default function Testimonials() {
  const [expanded, setExpanded] = useState({});
  const toggle = (name) => setExpanded(prev => ({ ...prev, [name]: !prev[name] }));

  return (
    <section className={styles.section} id="testimonials">
      <div className={styles.bgGlow} />
      <div className="container">

        <div className={styles.header}>
          <h2 className={`section-title anim anim-fade-up anim-d1 ${styles.heading}`}>
            WHY OUR CLIENTS LOVE US!
          </h2>
          <div className={`${styles.headingBar} anim anim-fade-up anim-d2`} />
        </div>

        <div className={styles.grid}>
          {testimonials.map((t, i) => {
            const isOpen = !!expanded[t.name];
            return (
              <div
                key={t.name}
                className={`${styles.card} anim anim-fade-up`}
                style={{ transitionDelay: `${0.1 + i * 0.1}s` }}
              >
                {/* Image */}
                <div className={styles.imgWrap}>
                  <img src={t.img} alt={t.name} className={styles.img} loading="lazy" />
                  <div className={styles.overlay} />
                  <div className={styles.quoteBadge}><QuoteIcon /></div>
                </div>

                {/* Content */}
                <div className={styles.content}>
                  <p className={isOpen ? styles.quoteFull : styles.quote}>
                    {t.quote}
                  </p>
                  <button className={styles.readMoreBtn} onClick={() => toggle(t.name)}>
                    {isOpen ? 'Read less ↑' : 'Read more →'}
                  </button>
                  <div className={styles.divider} />
                  <p className={styles.name}>{t.name}</p>
                  <p className={styles.role}>{t.role}</p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
