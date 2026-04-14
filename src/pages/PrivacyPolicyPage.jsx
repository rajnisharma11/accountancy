import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import styles from './PrivacyPolicyPage.module.css';

export default function PrivacyPolicyPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Header />
      <main>
        {/* Hero */}
        <section className={styles.hero}>
          <div className="container">
            <p className={styles.breadcrumb}>
              <Link to="/">Home</Link> / Privacy Policy
            </p>
            <h1 className={styles.heading}>Privacy Policy</h1>
            <p className={styles.sub}>Last updated: February 2026</p>
          </div>
        </section>

        {/* Content */}
        <section className={styles.content}>
          <div className={`container ${styles.inner}`}>
            <div className={styles.body}>

              <p className={styles.intro}>
                The Convoke Solutions ("we", "our", or "us") is committed to protecting your personal
                information and your right to privacy. This Privacy Policy explains how we collect,
                use, disclose, and safeguard your information when you visit our website or use our
                accountancy services.
              </p>

              <h2>1. Information We Collect</h2>
              <p>We may collect the following types of information:</p>
              <ul>
                <li><strong>Personal Identification Information:</strong> Name, email address, phone number, mailing address.</li>
                <li><strong>Financial Information:</strong> Tax records, financial statements, and other documents you provide for our services.</li>
                <li><strong>Business Information:</strong> Company name, registration details, and business financial data.</li>
                <li><strong>Usage Data:</strong> IP address, browser type, pages visited, and time spent on our website.</li>
              </ul>

              <h2>2. How We Use Your Information</h2>
              <p>We use the information we collect to:</p>
              <ul>
                <li>Provide, operate, and maintain our accountancy and financial services.</li>
                <li>Process transactions and send related information, including confirmations and invoices.</li>
                <li>Respond to comments, questions, and requests for customer support.</li>
                <li>Send administrative information such as changes to our terms and policies.</li>
                <li>Comply with legal and regulatory obligations, including tax authority requirements.</li>
                <li>Improve and personalise your experience on our website.</li>
              </ul>

              <h2>3. Sharing Your Information</h2>
              <p>
                We do not sell, trade, or otherwise transfer your personal information to outside parties
                except in the following circumstances:
              </p>
              <ul>
                <li><strong>Service Providers:</strong> Trusted third-party vendors who assist us in operating our website and services, subject to confidentiality agreements.</li>
                <li><strong>Legal Requirements:</strong> When required by law, court order, or governmental authority.</li>
                <li><strong>Business Transfers:</strong> In connection with a merger, acquisition, or sale of assets.</li>
                <li><strong>With Your Consent:</strong> Any other purpose with your explicit consent.</li>
              </ul>

              <h2>4. Data Security</h2>
              <p>
                We implement industry-standard security measures including SSL encryption, secure servers,
                and strict access controls to protect your personal and financial data. However, no method
                of transmission over the internet is 100% secure, and we cannot guarantee absolute security.
              </p>

              <h2>5. Data Retention</h2>
              <p>
                We retain your personal information only for as long as necessary to fulfil the purposes
                outlined in this policy, comply with legal obligations, resolve disputes, and enforce our
                agreements. Financial records are retained in accordance with applicable tax and accounting
                regulations.
              </p>

              <h2>6. Your Rights</h2>
              <p>Depending on your jurisdiction, you may have the right to:</p>
              <ul>
                <li>Access the personal information we hold about you.</li>
                <li>Request correction of inaccurate or incomplete data.</li>
                <li>Request deletion of your personal data, subject to legal obligations.</li>
                <li>Object to or restrict the processing of your data.</li>
                <li>Request a copy of your data in a portable format.</li>
              </ul>
              <p>To exercise any of these rights, please contact us at the details below.</p>

              <h2>7. Cookies</h2>
              <p>
                Our website uses cookies to enhance your browsing experience, analyse site traffic, and
                personalise content. You can control cookie settings through your browser preferences.
                Disabling cookies may affect certain features of our website.
              </p>

              <h2>8. Third-Party Links</h2>
              <p>
                Our website may contain links to third-party websites. We are not responsible for the
                privacy practices or content of those sites and encourage you to review their privacy
                policies independently.
              </p>

              <h2>9. Children's Privacy</h2>
              <p>
                Our services are not directed to individuals under the age of 18. We do not knowingly
                collect personal information from children. If we become aware of such collection, we
                will take steps to delete the information promptly.
              </p>

              <h2>10. Changes to This Policy</h2>
              <p>
                We may update this Privacy Policy from time to time. We will notify you of any significant
                changes by posting the new policy on this page with an updated date. We encourage you to
                review this policy periodically.
              </p>

              <h2>11. Contact Us</h2>
              <p>If you have any questions or concerns about this Privacy Policy, please contact us:</p>
              <ul>
                <li><strong>Email:</strong> info@theconvoke.com</li>
                <li><strong>Address (USA):</strong> 6523 Trenton Lake Lane, Houston, TX 77041</li>
                <li><strong>Address (India):</strong> E 279, Industrial Area, Sec-75, Mohali-160055</li>
              </ul>

            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
