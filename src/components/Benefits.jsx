import { useEffect, useRef, useState } from 'react';
import styles from './Benefits.module.css';

function CountUp({ stat, startDelay = 0 }) {
  const match = stat.match(/^(\d+)([%+]?)$/);
  const target = match ? parseInt(match[1]) : 0;
  const suffix = match ? match[2] : '';

  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const triggered = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !triggered.current) {
          triggered.current = true;
          // wait for card fade-in to complete before counting
          setTimeout(() => {
            const duration = 1600;
            const fps = 1000 / 60;
            const totalFrames = Math.round(duration / fps);
            let frame = 0;
            const timer = setInterval(() => {
              frame++;
              const eased = 1 - Math.pow(1 - frame / totalFrames, 3);
              setCount(Math.floor(eased * target));
              if (frame >= totalFrames) {
                setCount(target);
                clearInterval(timer);
              }
            }, fps);
          }, startDelay);
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [target, startDelay]);

  return <span ref={ref}>{count}{suffix}</span>;
}

const cards = [
  {
    num: '01',
    icon: '/images/icon11.png',
    colorClass: 'blue',
    // tag: 'Benefit 01',
    title: 'Save Money',
    desc: 'Save your business expense from 60-85% by eliminating full-time salaries, overheads, and compliance risks with expert and scalable financial support.',
    stat: '85%',
    statLabel: 'Average overhead reduction\nfor our clients',
  },
  {
    num: '02',
    icon: '/images/icon12.png',
    colorClass: 'green',
    // tag: 'Benefit 02',
    title: 'Save Time',
    desc: 'Utilize your time on things that help your business grow, whilst our experts handle your expenses.',
    stat: '40+',
    statLabel: 'Hours saved per month\nper client on average',
  },
  {
    num: '',
    icon: '/images/icon13.png',
    colorClass: 'red',
    // tag: 'Benefit 03',
    title: 'YOUR DEDICATED FINANCE TEAM',
    desc: 'No more worrying solo — access a full team of seasoned finance experts.',
    stat: '15+',
    statLabel: 'Dedicated finance experts\non your team',
  },
  {
    num: '',
    icon: '/images/icon14.png',
    colorClass: 'navy',
    // tag: 'Benefit 04',
    title: 'ALL-IN-ONE SOLUTION',
    desc: "The tools, technology, and team you need to drive your business — we've got you all covered!",
    stat: '100%',
    statLabel: 'Business finance needs\ncovered end to end',
  },
];

export default function Benefits() {
  return (
    <section className={styles.section} id="benefits">
      <div className="container">
<h2 className="section-title anim anim-fade-up anim-d1">
          We See The Financial Gaps —And Help<br /> You Bridge Them
        </h2>
        <p className="section-sub anim anim-fade-up anim-d2">
          Our expert team identifies where your business is losing money and puts the right systems in place to fix it — fast.
        </p>

        <div className={styles.grid}>
          {cards.map((c, i) => {
            const transitionDelay = 0.1 + i * 0.12;
            const countDelay = Math.round((transitionDelay + 0.7) * 1000);
            return (
              <div key={c.title} className={`${styles.card} ${styles[c.colorClass]} anim anim-fade-up`} style={{ transitionDelay: `${transitionDelay}s` }}>
                <div className={`${styles.icon} ${styles[c.colorClass]}`}>
                  <img src={c.icon} alt="" className={styles.iconImg} loading="lazy" decoding="async" />
                </div>
                <h3 className={styles.cardTitle}>{c.title}</h3>
                <p className={styles.cardDesc}>{c.desc}</p>
                <div className={styles.stat}>
                  <span className={`${styles.statNum} ${styles[c.colorClass]}`}>
                    <CountUp stat={c.stat} startDelay={countDelay} />
                  </span>
                  <span className={styles.statLabel} style={{ whiteSpace: 'pre-line' }}>
                    {c.statLabel}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
