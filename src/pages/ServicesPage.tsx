import Navbar from '../components/Navbar';
import Services from '../components/Services';
import Footer from '../components/Footer';
import WhatsAppButton from '../components/WhatsAppButton';
import ScrollProgress from '../components/ScrollProgress';
import { motion } from 'framer-motion';

export default function ServicesPage() {
  return (
    <>
      <ScrollProgress />
      <Navbar />
      <main className="pt-24 bg-brand-bg">
        <section className="bg-gradient-to-br from-purple/10 via-white to-brand-bg py-16 sm:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="max-w-3xl"
            >
              <span className="section-tag mb-4">Advanced Rehabilitation</span>
              <h1 className="font-poppins font-extrabold text-4xl sm:text-5xl text-charcoal mb-4">
                Our Advanced <span className="text-purple">Physiotherapy Services</span>
              </h1>
              <p className="font-inter text-brand-muted text-lg leading-relaxed">
                Discover a full spectrum of evidence-based treatments tailored to pain relief, recovery, mobility, and long-term wellness.
              </p>
            </motion.div>
          </div>
        </section>
        <Services showPageButton={false} />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
