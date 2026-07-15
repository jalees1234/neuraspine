import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import WhatsAppButton from '../components/WhatsAppButton';
import ScrollProgress from '../components/ScrollProgress';
import SEO from '../components/SEO';
import { motion } from 'framer-motion';
import { CheckCircle2, Target, Eye } from 'lucide-react';

const features = [
  'Fully certified and licensed physiotherapists',
  'Evidence-based treatment protocols',
  'State-of-the-art rehabilitation equipment',
  'Personalized care plans for every patient',
  'Compassionate and patient-centric approach',
  'Continuous clinical education and training',
];

export default function AboutPage() {
  return (
    <>
      <SEO
        title="About NeuraSpine Physiotherapy Clinic"
        description="Learn about NeuraSpine Physiotherapy & Wellness, a trusted physiotherapy clinic in Lahore focused on evidence-based rehabilitation and patient-centered care."
        keywords="physiotherapy clinic Lahore, trusted physiotherapist Lahore, rehabilitation clinic Lahore, evidence-based physiotherapy"
        path="/about"
      />
      <ScrollProgress />
      <Navbar />
      <main className="pt-24 bg-brand-bg">
        <section className="py-16 sm:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="rounded-3xl overflow-hidden shadow-[0_20px_60px_rgba(89,46,140,0.15)]"
            >
              <img
                src="https://images.pexels.com/photos/7659564/pexels-photo-7659564.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="NeuraSpine Physiotherapy Clinic"
                loading="lazy"
                decoding="async"
                className="w-full h-[420px] object-cover"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="section-tag mb-4">About Us</span>
              <h1 className="font-poppins font-extrabold text-4xl sm:text-5xl text-charcoal mb-6">
                Healing Through <span className="text-purple">Science & Compassion</span>
              </h1>
              <p className="font-inter text-brand-muted text-base leading-relaxed mb-8">
                NeuraSpine Physiotherapy & Wellness is a premier rehabilitation clinic in DHA Phase 6, Lahore. We are dedicated to delivering the best physiotherapy through evidence-based practice, advanced techniques, and a patient-first philosophy.
              </p>
              <div className="grid sm:grid-cols-2 gap-4 mb-8">
                <div className="bg-white rounded-2xl p-5 border border-brand-border">
                  <div className="flex items-center gap-2 mb-2">
                    <Target size={18} className="text-purple" />
                    <span className="font-poppins font-semibold text-charcoal text-sm">Our Mission</span>
                  </div>
                  <p className="font-inter text-brand-muted text-sm leading-relaxed">
                    To restore movement, relieve pain, and rebuild lives through expert physiotherapy and compassionate care.
                  </p>
                </div>
                <div className="bg-white rounded-2xl p-5 border border-brand-border">
                  <div className="flex items-center gap-2 mb-2">
                    <Eye size={18} className="text-purple" />
                    <span className="font-poppins font-semibold text-charcoal text-sm">Our Vision</span>
                  </div>
                  <p className="font-inter text-brand-muted text-sm leading-relaxed">
                    To be Pakistan&apos;s leading physiotherapy clinic, recognized for clinical excellence and transformative patient outcomes.
                  </p>
                </div>
              </div>
              <ul className="space-y-3">
                {features.map((f) => (
                  <li key={f} className="flex items-start gap-3 font-inter text-brand-text text-sm">
                    <CheckCircle2 size={17} className="text-purple mt-0.5 flex-shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
