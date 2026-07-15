import { ReactLenis } from 'lenis/react';
import { Router, Route } from './lib/router';
import { useIsTouchDevice } from './lib/useIsTouchDevice';
import SEO from './components/SEO';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import WhyChoose from './components/WhyChoose';
import Timeline from './components/Timeline';
import Testimonials from './components/Testimonials';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import ScrollProgress from './components/ScrollProgress';
import CustomCursor from './components/CustomCursor';
import BookAppointment from './pages/BookAppointment';
import ServicePage from './pages/ServicePage';
import ServicesPage from './pages/ServicesPage';
import AboutPage from './pages/AboutPage';
import WhyUsPage from './pages/WhyUsPage';

function HomePage() {
  const isTouchDevice = useIsTouchDevice();
  const page = (
    <>
      <SEO
        title="Physiotherapy Clinic in Lahore | NeuraSpine"
        description="NeuraSpine Physiotherapy & Wellness is a leading physiotherapy clinic in Lahore offering treatment for back pain, neck pain, sciatica, frozen shoulder, sports injuries, stroke rehab and more."
        keywords="physiotherapy clinic Lahore, physiotherapist Lahore, back pain treatment Lahore, neck pain treatment Lahore, sciatica physiotherapy, frozen shoulder treatment, sports injury rehab, stroke rehabilitation Lahore"
        path="/"
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'Physician',
          name: 'NeuraSpine Physiotherapy & Wellness',
          url: 'https://neuraspinephysio.com',
          telephone: '+923238719323',
          address: {
            '@type': 'PostalAddress',
            streetAddress: '57 Sector L, DHA Phase 6',
            addressLocality: 'Lahore',
            addressCountry: 'PK',
          },
          medicalSpecialty: ['Physical Therapy', 'Rehabilitation', 'Sports Medicine'],
          areaServed: 'Lahore',
        }}
      />
      <ScrollProgress />
      <CustomCursor />
      <Navbar />
      <main>
        <Hero />
        <Services />
        <WhyChoose />
        <Timeline />
        <Testimonials />
        <About />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );

  if (isTouchDevice === null) {
    return page;
  }

  return isTouchDevice ? (
    page
  ) : (
    <ReactLenis root options={{ lerp: 0.08, duration: 1.4, smoothWheel: true }}>
      {page}
    </ReactLenis>
  );
}

export default function App() {
  return (
    <Router>
      <Route path="/" element={<HomePage />} />
      <Route path="/services" element={<ServicesPage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/why-us" element={<WhyUsPage />} />
      <Route path="/book" element={<BookAppointment />} />
      <Route path="/service/:slug" element={<ServicePage />} />
    </Router>
  );
}
