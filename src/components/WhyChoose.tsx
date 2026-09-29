import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Brain, FlaskConical, ClipboardList, Dumbbell } from 'lucide-react';
import { useNavigate } from '../lib/router';

const reasons = [
  {
    icon: Brain,
    title: 'Experienced Physiotherapists',
    description: 'Our team holds advanced clinical degrees and brings decades of combined expertise across neuro, orthopaedic, and sports rehabilitation.',
    stat: '8+ Years',
    statLabel: 'Combined Experience',
  },
  {
    icon: FlaskConical,
    title: 'Evidence-Based Treatment',
    description: 'Every protocol we use is backed by the latest clinical research. We update our methods regularly to deliver the most effective outcomes.',
    stat: '100%',
    statLabel: 'Clinically Proven',
  },
  {
    icon: ClipboardList,
    title: 'Personalized Recovery Plans',
    description: 'No two patients are alike. Every treatment plan is individually designed following a thorough clinical assessment of your unique condition.',
    stat: '5000+',
    statLabel: 'Plans Created',
  },
  {
    icon: Dumbbell,
    title: 'Modern Rehabilitation Equipment',
    description: 'Our clinic is equipped with state-of-the-art physiotherapy technology, including ultrasound therapy, laser, and advanced exercise equipment.',
    stat: 'Modern',
    statLabel: 'Facility',
  },
];

export default function WhyChoose() {
  const headingRef = useRef(null);
  const inView = useInView(headingRef, { once: true, margin: '-100px' });
  const navigate = useNavigate();

  return (
    <section id="why-us" className="py-24 bg-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-purple/3 to-transparent pointer-events-none" />
      <div className="absolute -bottom-20 -left-20 w-96 h-96 rounded-full bg-purple/4 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          ref={headingRef}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="section-tag mb-4 justify-center">
            Why NeuraSpine
          </span>
          <h2 className="font-poppins font-extrabold text-4xl sm:text-5xl text-charcoal mb-4">
            Why Choose{' '}
            <span className="text-purple">NeuraSpine?</span>
          </h2>
          <p className="font-inter text-brand-muted text-lg max-w-2xl mx-auto">
            Pain may bring you in, but it should never define how you live.

Every person who walks through our doors has a different story. It may be a parent wanting to lift their child without pain, someone recovering after surgery, or an individual taking their first confident steps after a neurological condition. Every story deserves an approach that is just as individual.
          </p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-8"
          >
            <button
              onClick={() => navigate('/why-us')}
              className="btn-primary"
            >
              Learn More
            </button>
          </motion.div>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {reasons.map((r, i) => {
            const Icon = r.icon;
            return (
              <motion.div
                key={r.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.6, delay: i * 0.12 }}
                className="group relative bg-white border border-brand-border rounded-2xl p-7 overflow-hidden cursor-default"
                style={{ boxShadow: '0 4px 20px rgba(0,0,0,0.04)' }}
              >
                {/* Gradient border on hover */}
                <div className="absolute inset-0 rounded-2xl border-2 border-purple/0 group-hover:border-purple/30 transition-all duration-500" />

                {/* Background glow on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-purple/0 to-purple/0 group-hover:from-purple/4 group-hover:to-purple/0 transition-all duration-500 rounded-2xl" />

                <div className="relative z-10">
                  {/* Icon */}
                  <div className="w-14 h-14 rounded-2xl bg-purple/8 flex items-center justify-center mb-5 group-hover:bg-purple/15 transition-colors duration-300">
                    <Icon size={26} className="text-purple" />
                  </div>

                  <h3 className="font-poppins font-bold text-lg text-charcoal mb-3 group-hover:text-purple transition-colors duration-300">
                    {r.title}
                  </h3>
                  <p className="font-inter text-brand-muted text-sm leading-relaxed mb-5">
                    {r.description}
                  </p>

                  {/* Stat */}
                  <div className="pt-4 border-t border-brand-border">
                    <div className="font-poppins font-extrabold text-purple text-xl">{r.stat}</div>
                    <div className="font-inter text-brand-muted text-xs mt-0.5">{r.statLabel}</div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
