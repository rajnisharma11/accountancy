import { useState, useMemo } from 'react';
import styles from './Contact.module.css';

/* ── Icons ── */
const IconCal   = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/></svg>;
const IconClock = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>;
const IconCoffee= () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10 2v2"/><path d="M14 2v2"/><path d="M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1"/><path d="M6 2v2"/></svg>;
const IconArrow = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>;

/* ── Constants ── */
const DAY_NAMES   = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
const MONTH_NAMES = ['January','February','March','April','May','June','July','August','September','October','November','December'];
const TIME_SLOTS  = ['9:00 AM', '10:30 AM', '1:00 PM', '3:30 PM'];

function buildSchedule() {
  const today   = new Date();
  const dow     = today.getDay();
  const diffMon = dow === 0 ? -6 : 1 - dow;
  const monday  = new Date(today);
  monday.setDate(today.getDate() + diffMon);

  return DAY_NAMES.map((name, i) => {
    const d    = new Date(monday);
    d.setDate(monday.getDate() + i);
    const yyyy = d.getFullYear();
    const mm   = String(d.getMonth() + 1).padStart(2, '0');
    const dd   = String(d.getDate()).padStart(2, '0');
    return {
      date:    `${yyyy}-${mm}-${dd}`,
      day:     name,
      dateNum: String(d.getDate()),
      isToday: d.toDateString() === today.toDateString(),
      times:   [...TIME_SLOTS],
    };
  });
}

function formatDisplayDate(dateStr) {
  const [y, m, d] = dateStr.split('-');
  return `${MONTH_NAMES[parseInt(m, 10) - 1]} ${parseInt(d, 10)}, ${y}`;
}

function getCalMonth(schedule) {
  if (!schedule.length) return '';
  const [y, m] = schedule[0].date.split('-');
  const endM   = schedule[schedule.length - 1].date.split('-')[1];
  if (m !== endM) {
    return `${MONTH_NAMES[parseInt(m,10)-1]} / ${MONTH_NAMES[parseInt(endM,10)-1]} ${y}`;
  }
  return `${MONTH_NAMES[parseInt(m,10)-1]} ${y}`;
}

/* ══════════════════════════════════════════
   CoffeeChatScheduler Component
══════════════════════════════════════════ */
export default function CoffeeChatScheduler() {
  const schedule = useMemo(() => buildSchedule(), []);
  const calMonth = useMemo(() => getCalMonth(schedule), [schedule]);

  const todayEntry = schedule.find(d => d.isToday) || schedule[0];
  const [selectedDate, setSelectedDate] = useState(todayEntry.date);
  const [selectedTime, setSelectedTime] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const activeDay = schedule.find(d => d.date === selectedDate) || schedule[0];

  const handleDayClick = (entry) => {
    setSelectedDate(entry.date);
    setSelectedTime(null);
  };

  const handleSchedule = () => {
    if (!selectedTime) {
      alert('Please select a time slot first.');
      return;
    }
    setShowModal(true);
  };

  return (
    <>
    {showModal && (
      <div className={styles.modalOverlay} onClick={() => setShowModal(false)}>
        <div className={styles.modalCard} onClick={e => e.stopPropagation()}>
          <div className={styles.modalIcon}>
            <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>
          </div>
          <h3 className={styles.modalTitle}>Meeting Scheduled!</h3>
          <p className={styles.modalSub}>We'll send a confirmation shortly. Looking forward to chatting with you!</p>
          <div className={styles.modalDetails}>
            <div className={styles.modalDetailRow}>
              <span className={styles.modalDetailIcon}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/></svg>
              </span>
              {formatDisplayDate(selectedDate)}
            </div>
            <div className={styles.modalDetailRow}>
              <span className={styles.modalDetailIcon}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
              </span>
              {selectedTime}
            </div>
          </div>
          <button className={styles.modalDoneBtn} onClick={() => { setShowModal(false); setSelectedTime(null); }}>Done</button>
        </div>
      </div>
    )}
    <section className={styles.chatSection}>
      <div className="container">
        <div className={styles.chatGrid}>

          {/* ── Left: Text ── */}
          <div className="anim anim-slide-left">
            <div className={styles.chatTag}><IconCoffee /> Virtual or In-Person</div>
            <h2 className={styles.sectionH2}>
              Book a Coffee Chat <span className={styles.accent}>With Our Experts</span>
            </h2>
            <p className={styles.chatP}>
              A relaxed 30-minute session to discuss your business challenges and discover how we can help you grow.
            </p>

            {selectedTime && (
              <div className={styles.selectedSummary}>
                <span>📅 {formatDisplayDate(selectedDate)}</span>
                <span>⏰ {selectedTime}</span>
              </div>
            )}

            <button className={styles.chatBtn} onClick={handleSchedule}>
              Schedule a Meeting 
              {/*<IconArrow />*/}
            </button>
          </div>

          {/* ── Right: Calendar Card ── */}
          <div
            className={`${styles.calCard} anim anim-slide-right`}
            style={{ transitionDelay: '.15s' }}
          >
            <div className={styles.calHead}>
              <span className={styles.calIconWrap}><IconCal /></span>
              <span className={styles.calMonth}>{calMonth}</span>
            </div>

            <div className={styles.calDays}>
              {schedule.map(entry => (
                <div
                  key={entry.date}
                  className={`${styles.calDay} ${entry.date === selectedDate ? styles.calDayActive : ''}`}
                  onClick={() => handleDayClick(entry)}
                >
                  <span className={styles.calDayName}>{entry.day}</span>
                  <span className={styles.calDayNum}>{entry.dateNum}</span>
                </div>
              ))}
            </div>

            <div className={styles.calTimesLabel}><IconClock /> Available Times</div>
            <div className={styles.calTimes}>
              {activeDay.times.map(slot => (
                <div
                  key={slot}
                  className={`${styles.calSlot} ${slot === selectedTime ? styles.calSlotActive : ''}`}
                  onClick={() => setSelectedTime(slot)}
                >
                  {slot}
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
    </>
  );
}
