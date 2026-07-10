import { useRef, useEffect, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { CheckCircle2, Target, Eye } from 'lucide-react';
import { useNavigate } from '../lib/router';

const counters = [
  { end: 5, suffix: '+', label: 'Years Experience' },
  { end: 1000, suffix: '+', label: 'Patients Treated' },
  { end: 98, suffix: '%', label: 'Success Rate' },
  { end: 100, suffix: '%', label: 'Evidence-Based' },
];

function Counter({ end, suffix, label, started }: { end: number; suffix: string; label: string; started: boolean }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!started) return;
    let frame = 0;
    const duration = 2000;
    const fps = 60;
    const totalFrames = (duration / 1000) * fps;

    const timer = setInterval(() => {
      frame++;
      const progress = frame / totalFrames;
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.min(Math.round(eased * end), end));
      if (frame >= totalFrames) clearInterval(timer);
    }, 1000 / fps);

    return () => clearInterval(timer);
  }, [started, end]);

  return (
    <div className="text-center">
      <div className="font-poppins font-extrabold text-3xl sm:text-4xl text-white">
        {count.toLocaleString()}{suffix}
      </div>
      <div className="font-inter text-white/60 text-sm mt-1">{label}</div>
    </div>
  );
}

const features = [
  'Fully certified and licensed physiotherapists',
  'Evidence-based treatment protocols',
  'State-of-the-art rehabilitation equipment',
  'Personalized care plans for every patient',
  'Compassionate and patient-centric approach',
  'Continuous clinical education and training',
];

export default function About() {
  const headingRef = useRef(null);
  const counterRef = useRef(null);
  const inView = useInView(headingRef, { once: true, margin: '-100px' });
  const counterInView = useInView(counterRef, { once: true, margin: '-50px' });
  const navigate = useNavigate();

  return (
    <section id="about" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-[0_20px_60px_rgba(89,46,140,0.15)]">
              <img
                src="https://images.pexels.com/photos/7659564/pexels-photo-7659564.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="NeuraSpine Physiotherapy Clinic"
                className="w-full h-[500px] object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/40 via-transparent to-transparent" />
            </div>

            {/* Floating badge */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -bottom-6 -right-6 bg-white rounded-2xl shadow-[0_10px_40px_rgba(89,46,140,0.15)] p-5 border border-brand-border"
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-purple/10 flex items-center justify-center">
                  <CheckCircle2 size={24} className="text-purple" />
                </div>
                <div>
                  <div className="font-poppins font-bold text-charcoal text-sm">DHA Lahore</div>
                  <div className="font-inter text-brand-muted text-xs">57 Sector L, Phase 6</div>
                </div>
              </div>
            </motion.div>

            {/* Decoration */}
            <div className="absolute -top-6 -left-6 w-24 h-24 rounded-2xl border-4 border-purple/10 bg-purple/5 -z-10" />
          </motion.div>

          {/* Right: Content */}
          <motion.div
            ref={headingRef}
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <span className="section-tag mb-4">About Us</span>
            <h2 className="font-poppins font-extrabold text-4xl sm:text-5xl text-charcoal mb-6">
              Healing Through{' '}
              <span className="text-purple">Science &</span>{' '}
              Compassion
            </h2>
            <p className="font-inter text-brand-muted text-base leading-relaxed mb-6">
              NeuraSpine Physiotherapy & Wellness is a premier rehabilitation clinic in DHA Phase 6, Lahore. We are dedicated to deliver the best physiotherapy through evidence-based practice, advanced techniques, and a patient-first philosophy.
            </p>

            {/* Mission & Vision */}
            <div className="grid sm:grid-cols-2 gap-4 mb-8">
              <div className="bg-brand-bg rounded-2xl p-5 border border-brand-border">
                <div className="flex items-center gap-2 mb-2">
                  <Target size={18} className="text-purple" />
                  <span className="font-poppins font-semibold text-charcoal text-sm">Our Mission</span>
                </div>
                <p className="font-inter text-brand-muted text-xs leading-relaxed">
                  To restore movement, relieve pain, and rebuild lives through expert physiotherapy and compassionate care.
                </p>
              </div>
              <div className="bg-brand-bg rounded-2xl p-5 border border-brand-border">
                <div className="flex items-center gap-2 mb-2">
                  <Eye size={18} className="text-purple" />
                  <span className="font-poppins font-semibold text-charcoal text-sm">Our Vision</span>
                </div>
                <p className="font-inter text-brand-muted text-xs leading-relaxed">
                  To be Pakistan's leading physiotherapy clinic, recognized for clinical excellence and transformative patient outcomes.
                </p>
              </div>
            </div>

            {/* Features */}
            <ul className="space-y-3 mb-8">
              {features.map((f, i) => (
                <motion.li
                  key={f}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  className="flex items-start gap-3 font-inter text-brand-text text-sm"
                >
                  <CheckCircle2 size={17} className="text-purple mt-0.5 flex-shrink-0" />
                  {f}
                </motion.li>
              ))}
            </ul>

            <button
              onClick={() => navigate('/about')}
              className="btn-primary"
            >
              Learn More
            </button>
          </motion.div>
        </div>

        {/* Counter strip */}
        <motion.div
          ref={counterRef}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-20 bg-charcoal rounded-3xl p-10 grid grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {counters.map(c => (
            <Counter key={c.label} {...c} started={counterInView} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
