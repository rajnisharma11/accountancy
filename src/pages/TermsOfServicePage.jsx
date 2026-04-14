import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import styles from './TermsOfServicePage.module.css';

export default function TermsOfServicePage() {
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
              <Link to="/">Home</Link> / Terms of Service
            </p>
            <h1 className={styles.heading}>Terms of Service</h1>
            <p className={styles.sub}>Last updated: February 2026</p>
          </div>
        </section>

        {/* Content */}
        <section className={styles.content}>
          <div className={`container ${styles.inner}`}>
            <div className={styles.body}>

              <p className={styles.intro}>
                Please read these Terms of Service carefully before using the website or services
                provided by The Convoke Solutions ("Company", "we", "us", or "our"). By accessing
                or using our services, you agree to be bound by these terms. If you do not agree,
                please do not use our services.
              </p>

              <h2>1. Acceptance of Terms</h2>
              <p>
                By accessing our website or engaging our accountancy and financial services, you confirm
                that you are at least 18 years of age, have read and understood these Terms, and agree
                to be legally bound by them. These Terms apply to all visitors, clients, and users of
                our services.
              </p>

              <h2>2. Services Provided</h2>
              <p>The Convoke Solutions provides professional accountancy and financial services including, but not limited to:</p>
              <ul>
                <li>Tax preparation, planning, and filing for individuals and businesses.</li>
                <li>Bookkeeping and financial record management.</li>
                <li>Audit support and representation.</li>
                <li>Payroll processing and compliance.</li>
                <li>Business advisory and financial consulting.</li>
              </ul>
              <p>
                The scope of services will be defined in a separate engagement letter or service agreement
                signed between you and the Company.
              </p>

              <h2>3. Client Responsibilities</h2>
              <p>As a client, you agree to:</p>
              <ul>
                <li>Provide accurate, complete, and timely information required for the delivery of services.</li>
                <li>Notify us promptly of any changes to your financial circumstances or business operations.</li>
                <li>Review all documents, reports, and filings we prepare before submission or finalisation.</li>
                <li>Comply with all applicable laws and regulations relevant to your financial obligations.</li>
                <li>Maintain the confidentiality of any login credentials or secure portals we provide.</li>
              </ul>

              <h2>4. Fees and Payment</h2>
              <p>
                Fees for our services are outlined in the engagement letter or service agreement. Unless
                otherwise agreed in writing:
              </p>
              <ul>
                <li>All invoices are due within 30 days of the invoice date.</li>
                <li>Late payments may incur interest at a rate of 1.5% per month.</li>
                <li>We reserve the right to suspend services for accounts with outstanding balances.</li>
                <li>All fees are exclusive of applicable taxes unless stated otherwise.</li>
              </ul>

              <h2>5. Confidentiality</h2>
              <p>
                We treat all client information as strictly confidential. We will not disclose your
                personal or financial information to third parties except as required by law, with your
                explicit consent, or as necessary to deliver the agreed services (e.g., filing with tax
                authorities). Please refer to our <Link to="/privacy-policy">Privacy Policy</Link> for
                further details.
              </p>

              <h2>6. Accuracy of Information</h2>
              <p>
                While we strive to provide accurate and reliable services, our work is based on the
                information you supply. The Company is not liable for errors resulting from incomplete,
                inaccurate, or misleading information provided by the client. Clients are responsible
                for reviewing all final documents before approval.
              </p>

              <h2>7. Limitation of Liability</h2>
              <p>
                To the fullest extent permitted by law, The Convoke Solutions shall not be liable for
                any indirect, incidental, special, or consequential damages arising from the use of our
                services. Our total liability in any matter arising out of these Terms shall not exceed
                the total fees paid by you for the specific service giving rise to the claim in the
                three months preceding the claim.
              </p>

              <h2>8. Intellectual Property</h2>
              <p>
                All content on our website, including text, graphics, logos, and software, is the
                property of The Convoke Solutions and is protected by applicable intellectual property
                laws. You may not reproduce, distribute, or create derivative works without our express
                written permission.
              </p>

              <h2>9. Termination of Services</h2>
              <p>
                Either party may terminate the service engagement with written notice as specified in
                the engagement letter. Upon termination:
              </p>
              <ul>
                <li>All outstanding fees become immediately due and payable.</li>
                <li>We will provide you with copies of your documents and records upon request.</li>
                <li>Confidentiality obligations survive the termination of services.</li>
              </ul>

              <h2>10. Governing Law</h2>
              <p>
                These Terms shall be governed by and construed in accordance with the laws of the
                State of New York, United States, without regard to its conflict of law provisions.
                Any disputes arising under these Terms shall be subject to the exclusive jurisdiction
                of the courts located in New York County.
              </p>

              <h2>11. Changes to These Terms</h2>
              <p>
                We reserve the right to update or modify these Terms at any time. Changes will be
                effective upon posting to our website with an updated date. Continued use of our
                services after changes constitutes your acceptance of the revised Terms. We encourage
                you to review this page periodically.
              </p>

              <h2>12. Contact Us</h2>
              <p>If you have any questions about these Terms of Service, please contact us:</p>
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
