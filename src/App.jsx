import { useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import './App.css';

import Header        from './components/Header';
import Hero          from './components/Hero';
import About         from './components/About';
import TrustedBy     from './components/TrustedBy';
import Benefits      from './components/Benefits';
import ServicesDetail from './components/ServicesDetail';
import TaxSupport    from './components/TaxSupport';
import Process       from './components/Process';
import Testimonials  from './components/Testimonials';
import Footer        from './components/Footer';
import ContactPage        from './pages/ContactPage';
import PrivacyPolicyPage  from './pages/PrivacyPolicyPage';
import TermsOfServicePage from './pages/TermsOfServicePage';

function Home() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('in-view'); }),
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );
    document.querySelectorAll('.anim').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Header />
      <main>
        <Hero />
        <TrustedBy />
        <Benefits />
        <ServicesDetail />
        <TaxSupport />
        <Process />
        <Testimonials />
        <About />
      </main>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/"        element={<Home />} />
      <Route path="/contact"        element={<ContactPage />} />
      <Route path="/privacy-policy"   element={<PrivacyPolicyPage />} />
      <Route path="/terms-of-service" element={<TermsOfServicePage />} />
    </Routes>
  );
}


