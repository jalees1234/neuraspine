import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import WhatsAppButton from '../components/WhatsAppButton';
import ScrollProgress from '../components/ScrollProgress';
import { motion } from 'framer-motion';
import { Brain, FlaskConical, ClipboardList, Dumbbell } from 'lucide-react';

const reasons = [
  {
    icon: Brain,
    title: 'Experienced Physiotherapists',
    description: 'Our team brings advanced clinical experience tailored to neuro, orthopaedic, and sports rehabilitation.',
  },
  {
    icon: FlaskConical,
    title: 'Evidence-Based Treatment',
    description: 'Every therapy plan is grounded in current clinical research and updated regularly for the best outcomes.',
  },
  {
    icon: ClipboardList,
    title: 'Personalized Recovery Plans',
    description: 'We develop treatment plans based on a detailed assessment of your condition, goals, and lifestyle.',
  },
  {
    icon: Dumbbell,
    title: 'Modern Rehabilitation Equipment',
    description: 'Our clinic combines hands-on treatment with advanced rehabilitation tools and exercise programs.',
  },
];

export default function WhyUsPage() {
  return (
    <>
      <ScrollProgress />
      <Navbar />
      <main className="pt-24 bg-brand-bg">
        <section className="py-16 sm:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="max-w-3xl mb-12"
            >
              <span className="section-tag mb-4">Why NeuraSpine</span>
              <h1 className="font-poppins font-extrabold text-4xl sm:text-5xl text-charcoal mb-4">
                Why Patients Choose <span className="text-purple">NeuraSpine</span>
              </h1>
              <p className="font-inter text-brand-muted text-lg leading-relaxed">
                We combine expert clinical care with compassion, modern tools, and a personal approach to recovery.
              </p>
            </motion.div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {reasons.map((r, i) => {
                const Icon = r.icon;
                return (
                  <motion.div
                    key={r.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: i * 0.08 }}
                    className="bg-white rounded-2xl border border-brand-border p-8 shadow-sm"
                  >
                    <div className="w-14 h-14 rounded-2xl bg-purple/10 flex items-center justify-center mb-5">
                      <Icon size={26} className="text-purple" />
                    </div>
                    <h2 className="font-poppins font-bold text-xl text-charcoal mb-3">{r.title}</h2>
                    <p className="font-inter text-brand-muted text-sm leading-relaxed">{r.description}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
