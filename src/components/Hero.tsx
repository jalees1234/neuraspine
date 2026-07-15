import { useState, useRef, useEffect } from 'react';
import { useNavigate } from '../lib/router';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import { ArrowRight, ChevronRight } from 'lucide-react';
import { useIsTouchDevice } from '../lib/useIsTouchDevice';

const counters = [
  { end: 5000, suffix: '+', label: 'Patients Treated' },
  { end: 5, suffix: '+', label: 'Years Experience' },
  { end: 98, suffix: '%', label: 'Patient Satisfaction' },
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

const treatments = [
  'General Consultation',
  'Back Pain/Sciatica',
  'Frozen Shoulder',
  'Neck Pain',
  'Sports Injury',
  'Women Health & Pelvic Floor',
  'Post-Surgery Rehab',
  'Arthritis and Joint Care',
  'Stroke Rehab',
  "Parkinson's Disease",
  'Fibromyalgia',
  'Dry Needling',
  'Electrotherapy',
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] } },
};

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const isTouchDevice = useIsTouchDevice();
  const yBg = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const opacityBg = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', phone: '', treatment: '', date: '' });

  const counterRef = useRef(null);
  const counterInView = useInView(counterRef, { once: true, margin: '-50px' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (form.name) params.set('name', form.name);
    if (form.phone) params.set('phone', form.phone);
    if (form.treatment) params.set('concern', form.treatment);
    if (form.date) params.set('date', form.date);
    navigate(`/book?${params.toString()}`);
  };

  return (
    <section id="home" ref={ref} className="relative min-h-screen flex items-center bg-hero-pattern overflow-hidden">
      {/* Background elements */}
      <motion.div style={isTouchDevice ? { opacity: 1 } : { y: yBg, opacity: opacityBg }} className="absolute inset-0 pointer-events-none">
        {/* Soft purple glow */}
        <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] rounded-full bg-purple/5 blur-3xl" />
        <div className="absolute bottom-[-10%] left-[-5%] w-[400px] h-[400px] rounded-full bg-purple/4 blur-3xl" />

        {!isTouchDevice && (
          <>
            <motion.div
              animate={{ y: [-15, 15, -15] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute top-24 right-[15%] w-16 h-16 rounded-full border-2 border-purple/15"
            />
            <motion.div
              animate={{ y: [10, -10, 10] }}
              transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
              className="absolute top-1/3 left-[8%] w-8 h-8 rounded-full bg-purple/8"
            />
            <motion.div
              animate={{ y: [-8, 8, -8] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
              className="absolute bottom-32 right-[25%] w-12 h-12 rounded-full border border-purple/10"
            />
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              className="absolute top-1/2 right-[5%] w-24 h-24 rounded-full border border-dashed border-purple/10"
            />
          </>
        )}

        {/* Subtle grid */}
        <div
          className="absolute inset-0 opacity-[0.015]"
          style={{
            backgroundImage: `linear-gradient(#592E8C 1px, transparent 1px), linear-gradient(90deg, #592E8C 1px, transparent 1px)`,
            backgroundSize: '60px 60px',
          }}
        />
      </motion.div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Content */}
          <motion.div variants={container} initial="hidden" animate="show">
            {/* Tag */}
            <motion.div variants={item} className="mb-3">
              <span className="section-tag">
                <ChevronRight size={14} />
                Experience the best Physiotherapy services in Lahore.
              </span>
            </motion.div>

            {/* Heading */}
            <motion.h1 variants={item} className="font-poppins font-bold text-3xl sm:text-4xl lg:text-5xl leading-[1.1] text-charcoal mb-3">
              Physiotherapy Clinic in Lahore for<br></br>{' '}
              <span className="relative">
                <span className="text-purple">Back Pain, Sciatica, Sports Injuries & More.</span>
              </span>
            </motion.h1>

            {/* Sub-heading Line */}
<motion.p 
  variants={item} 
    className="font-inter font-black italic text-charcoal text-2xl mb-0.5"
>
-Beyond The Pain
</motion.p>

            {/* Description */}
            <motion.p variants={item} className="font-inter text-brand-muted text-lg leading-relaxed mb-6 max-w-lg">
              NeuraSpine is a leading physiotherapy and rehabilitation clinic in Lahore specializing in back pain treatment, neck pain treatment, sciatica physiotherapy, frozen shoulder treatment, arthritis and joint care, sports injury rehab, stroke rehabilitation, Parkinson’s disease rehab, post-surgical rehabilitation, pelvic floor physiotherapy, and women’s health.
            </motion.p>

            {/* Buttons */}
            <motion.div variants={item} className="flex flex-wrap gap-4 mb-8">
              <motion.button
                onClick={() => navigate('/book')}
                className="btn-primary flex items-center gap-2 text-base px-7 py-3.5"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                Book Appointment
                <ArrowRight size={18} />
              </motion.button>
              <motion.button
                onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
                className="btn-outline flex items-center gap-2 text-base px-7 py-3.5"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                Explore Services
              </motion.button>
            </motion.div>
          </motion.div>

          {/* Right: Booking Card */}
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              className="bg-white rounded-3xl shadow-[0_30px_80px_rgba(89,46,140,0.12)] border border-brand-border p-8 relative"
            >
              {/* Card glow */}
              <div className="absolute -inset-1 bg-gradient-to-br from-purple/10 via-transparent to-purple/5 rounded-3xl blur-sm -z-10" />

              <h2 className="font-poppins font-bold text-2xl text-charcoal mb-1">Book a Consultation</h2>
              <p className="font-inter text-brand-muted text-sm mb-6">
                Skip the waitlist. Book now and get{' '}
                <span className="text-purple font-semibold">20% off</span> your first session.
              </p>

              <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block font-inter text-xs font-semibold uppercase tracking-wider text-brand-muted mb-1.5">
                      Patient Full Name
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Ahmed Ali"
                      value={form.name}
                      onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                      required
                      className="input-purple w-full border border-brand-border rounded-xl px-4 py-3 font-inter text-sm text-brand-text placeholder:text-brand-muted/60 transition-all duration-300 focus:border-purple"
                    />
                  </div>
                  <div>
                    <label className="block font-inter text-xs font-semibold uppercase tracking-wider text-brand-muted mb-1.5">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      placeholder="e.g. +92 300 0000000"
                      value={form.phone}
                      onChange={e => setForm(f => ({ ...f, phone: e.target.value }))}
                      required
                      className="input-purple w-full border border-brand-border rounded-xl px-4 py-3 font-inter text-sm text-brand-text placeholder:text-brand-muted/60 transition-all duration-300 focus:border-purple"
                    />
                  </div>
                  <div>
                    <label className="block font-inter text-xs font-semibold uppercase tracking-wider text-brand-muted mb-1.5">
                      Primary Concern
                    </label>
                    <select
                      value={form.treatment}
                      onChange={e => setForm(f => ({ ...f, treatment: e.target.value }))}
                      required
                      className="input-purple w-full border border-brand-border rounded-xl px-4 py-3 font-inter text-sm text-brand-text bg-white transition-all duration-300 focus:border-purple"
                    >
                      <option value="">Select treatment</option>
                      {treatments.map(t => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block font-inter text-xs font-semibold uppercase tracking-wider text-brand-muted mb-1.5">
                      Preferred Date
                    </label>
                    <input
                      type="date"
                      value={form.date}
                      onChange={e => setForm(f => ({ ...f, date: e.target.value }))}
                      className="input-purple w-full border border-brand-border rounded-xl px-4 py-3 font-inter text-sm text-brand-text transition-all duration-300 focus:border-purple"
                    />
                  </div>
                  <motion.button
                    type="submit"
                    className="btn-primary w-full text-base py-4 mt-2 flex items-center justify-center gap-2"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Continue to Booking
                    <ArrowRight size={18} />
                  </motion.button>
                </form>

              {/* Trust badges */}
              <div className="flex items-center justify-center gap-6 mt-6 pt-5 border-t border-brand-border">
                <div className="text-center">
                  <div className="font-poppins font-bold text-purple text-lg">100%</div>
                  <div className="font-inter text-brand-muted text-xs">Medical</div>
                </div>
                <div className="w-px h-8 bg-brand-border" />
                <div className="text-center">
                  <div className="font-poppins font-bold text-purple text-lg">Certified</div>
                  <div className="font-inter text-brand-muted text-xs">Clinical Team</div>
                </div>
                <div className="w-px h-8 bg-brand-border" />
                <div className="text-center">
                  <div className="font-poppins font-bold text-purple text-lg">5K+</div>
                  <div className="font-inter text-brand-muted text-xs">Patients</div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Animated counter strip */}
        <motion.div
          ref={counterRef}
          initial={{ opacity: 0, y: 40 }}
          animate={counterInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mt-16 bg-charcoal rounded-3xl p-10 grid grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {counters.map(c => (
            <Counter key={c.label} {...c} started={counterInView} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}