import { useState } from 'react';
import { Link } from 'react-router-dom';
import styles from './Contact.module.css';

const IconPhone = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 1.18h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.88a16 16 0 0 0 6.29 6.29l1.46-1.46a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7a2 2 0 0 1 1.72 2.02z"/>
  </svg>
);

const IconMail = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="16" x="2" y="4" rx="2"/>
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
  </svg>
);

const IconPin = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/>
    <circle cx="12" cy="10" r="3"/>
  </svg>
);

const IconArrow = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12h14"/>
    <path d="m12 5 7 7-7 7"/>
  </svg>
);

const IconCheck = () => (
  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>
  </svg>
);

export default function Contact() {
  const [form, setForm]           = useState({
    company: '', name: '', email: '', phone: '', consultation: '', consent: false,
  });
  const [errors, setErrors]       = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading]     = useState(false);

  const set = (field, value) => {
    setForm(f => ({ ...f, [field]: value }));
    setErrors(e => ({ ...e, [field]: undefined }));
  };

  const validate = () => {
    const e = {};
    if (!form.name.trim())                                  e.name  = 'Required';
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) e.email = 'Valid email required';
    if (!form.phone.trim())                                 e.phone = 'Required';
    if (!form.consent)                                      e.consent = 'You must agree to continue';
    return e;
  };

  const RECAPTCHA_SITE_KEY = '6LfO3LQsAAAAAGZP5jqjceiTQ6z42VtgA9D4hsrP';

  const getRecaptchaToken = () => new Promise((resolve, reject) => {
    const attempt = () => {
      if (!window.grecaptcha) {
        reject(new Error('reCAPTCHA not loaded'));
        return;
      }
      window.grecaptcha.ready(() => {
        window.grecaptcha
          .execute(RECAPTCHA_SITE_KEY, { action: 'contact_submit' })
          .then(resolve)
          .catch(reject);
      });
    };

    // Wait up to 5 s for the script to load
    if (window.grecaptcha) {
      attempt();
    } else {
      let waited = 0;
      const timer = setInterval(() => {
        waited += 100;
        if (window.grecaptcha) { clearInterval(timer); attempt(); }
        else if (waited >= 5000) { clearInterval(timer); reject(new Error('reCAPTCHA timeout')); }
      }, 100);
    }
  });

  const handleSubmit = async (ev) => {
    ev.preventDefault();
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }

    setLoading(true);

    let recaptchaToken = '';
    const isLocalhost = ['localhost', '127.0.0.1'].includes(window.location.hostname);
    if (isLocalhost) {
      recaptchaToken = 'localhost_bypass';
    } else {
      try {
        recaptchaToken = await getRecaptchaToken();
      } catch (err) {
        console.error('reCAPTCHA error:', err);
        setErrors({ form: 'reCAPTCHA failed. Please refresh and try again.' });
        setLoading(false);
        return;
      }
    }

    const body = new URLSearchParams({
      name:         form.name,
      email:        form.email,
      phone:        form.phone,
      company:      form.company,
      consultation: form.consultation || 'No',
      recaptcha_token: recaptchaToken,
      ...(form.consent ? { consent: '1' } : {}),
    });

    try {
      const res  = await fetch('/contact.php', { method: 'POST', body });
      const data = await res.json();
      if (data.success) {
        setSubmitted(data.ref || true);
        if (form.consultation !== 'No') {
          setTimeout(() => {
            window.open('https://calendly.com/tconvoke/?timezone=America%2FChicago', '_blank');
          }, 3000);
        }
      } else {
        setErrors({ form: data.message || 'Something went wrong. Please try again.' });
      }
    } catch {
      setErrors({ form: 'Network error. Please try again.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
    {/* ── Hero Section ── */}
    <section className={styles.heroSection}>
      <div className={styles.blob1} />
      <div className={styles.blob2} />
      <div className="container">
        <div className={styles.heroGrid}>
          <div className={`${styles.heroLeft} anim anim-slide-left`}>
            <span className={styles.heroTag}>Get In Touch</span>
            <h1 className={styles.heroH1}>
              Let's Start a <span className={styles.accent}>Conversation</span>
            </h1>
            <p className={styles.heroP}>
              Have questions about your finances or ready to take the next step? Our team of expert financial advisors is here to help you gain clarity and grow with confidence.
            </p>

          </div>
          <div className={`${styles.heroRight} anim anim-slide-right`}>
            <div className={styles.heroImgBg} />
            <img
              src="/images/contact-us.png"
              alt="Contact Us"
              className={styles.heroImg}
            />
          </div>
        </div>
      </div>
    </section>

    <section className={styles.formSection} id="contact-form">
      <div className="container">
        <div className={styles.formGrid}>

          {/* ── Form Card ── */}
          <div className={`${styles.glassCard} anim anim-slide-left`} style={{ transitionDelay: '0.1s' }}>
            {submitted ? (
              <div className={styles.successMessage}>
                <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>
                </svg>
                <h2 className={styles.cardH3}>Thank You!</h2>
                <p className={styles.cardP}>
                  {form.consultation === 'No'
                    ? 'Your message has been received. We\'ll get back to you within one business day.'
                    : 'Your consultation request has been received. Redirecting you to schedule your appointment…'}
                </p>
              </div>
            ) : (
            <>
            <h2 className={styles.cardH3}>Book a Free Consultation With Our Team Of Financial Advisors!</h2>
            <p className={styles.cardP}>Fill out the form below and our solution expert will contact you.</p>
            <form className={styles.form} noValidate onSubmit={handleSubmit}>
              <div className={styles.row2}>
                <div className={styles.fieldWrap}>
                  <input
                    placeholder="Name of the Company"
                    className={styles.field}
                    type="text"
                    value={form.company}
                    name="company"
                    onChange={e => set('company', e.target.value)}
                  />
                </div>
                <div className={styles.fieldWrap}>
                  <input
                    placeholder="Your Name*"
                    className={`${styles.field} ${errors.name ? styles.fieldError : ''}`}
                    type="text"
                    value={form.name}
                    name="name"
                    onChange={e => set('name', e.target.value)}
                  />
                  {errors.name && <span className={styles.errMsg}>{errors.name}</span>}
                </div>
              </div>

              <div className={styles.row2}>
                <div className={styles.fieldWrap}>
                  <input
                    placeholder="Email ID*"
                    className={`${styles.field} ${errors.email ? styles.fieldError : ''}`}
                    type="email"
                    value={form.email}
                    name="email"
                    onChange={e => set('email', e.target.value)}
                  />
                  {errors.email && <span className={styles.errMsg}>{errors.email}</span>}
                </div>
                <div className={styles.fieldWrap}>
                  <input
                    placeholder="Contact No.*"
                    className={`${styles.field} ${errors.phone ? styles.fieldError : ''}`}
                    type="tel"
                    value={form.phone}
                    name="phone"
                    onChange={e => set('phone', e.target.value)}
                  />
                  {errors.phone && <span className={styles.errMsg}>{errors.phone}</span>}
                </div>
              </div>

              <div className={styles.consultationWrap}>
                <p className={styles.consultationLabel}>Are you interested in a free consultation with our team?</p>
                <div className={styles.consultationOptions}>
                  {['Yes', 'No'].map(opt => (
                    <label
                      key={opt}
                      className={`${styles.radioOption} ${form.consultation === opt ? styles.radioSelected : ''}`}
                    >
                      <input
                        type="radio"
                        value={opt}
                        name="consultation"
                        checked={form.consultation === opt}
                        onChange={() => set('consultation', opt)}
                      />
                      {opt}
                    </label>
                  ))}
                </div>
              </div>

              <div className={`${styles.fieldWrap} ${styles.checkboxWrap}`}>
                <input
                  id="consent"
                  className={styles.checkbox}
                  type="checkbox"
                  name="consent"
                  checked={form.consent}
                  onChange={e => set('consent', e.target.checked)}
                />
                <label htmlFor="consent" className={styles.checkboxLabel}>
                  I consent to processing of my personal data for The Convoke to contact me and receive occasional marketing
                  communications. For more information, please read our{' '}
                  <Link className={styles.checkboxLink} to="/privacy-policy">Privacy Policy</Link>
                  {' '}and{' '}
                  <Link className={styles.checkboxLink} to="/terms-of-service">Terms of Use</Link>.
                </label>
              </div>
              {errors.consent && <p className={styles.errBanner}>{errors.consent}</p>}
              {errors.form    && <p className={styles.errBanner}>{errors.form}</p>}

              <button type="submit" className={styles.submitBtn} disabled={loading}>
                {loading ? 'Sending…' : <> Submit <IconArrow /> </>}
              </button>
            </form>
            </>
            )}
          </div>

          {/* ── Contact Details ── */}
          <div className={`${styles.contactDetails} anim anim-slide-right`} style={{ transitionDelay: '0.2s' }}>
            <div>
              <h3 className={styles.contactDetailsTitle}>Contact Details</h3>
              <p className={styles.contactDetailsSubtitle}>Reach out to us directly through any of the channels below.</p>
            </div>

            <div className={styles.contactItem}>
              <div className={styles.contactIconWrap}><IconPhone /></div>
              <div className={styles.contactItemText}>
                <p className={styles.contactItemLabel}>Phone</p>
                <p className={styles.contactItemValue}>+1 (346)-554-5865</p>
              </div>
            </div>

            <div className={styles.contactItem}>
              <div className={styles.contactIconWrap}><IconMail /></div>
              <div className={styles.contactItemText}>
                <p className={styles.contactItemLabel}>Email</p>
                <p className={styles.contactItemValue}>info@theconvoke.com</p>
              </div>
            </div>

            <div className={styles.contactItem}>
              <div className={styles.contactIconWrap}><IconPin /></div>
              <div className={styles.contactItemText}>
                <p className={styles.contactItemLabel}>Address</p>
                <p className={styles.contactItemValue}>6523 Trenton Lake Lane,<br />Houston, TX 77041</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
    </>
  );
}
