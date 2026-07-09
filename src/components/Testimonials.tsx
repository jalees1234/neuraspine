import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Sana Mirza',
    location: 'DHA Phase 6, Lahore',
    condition: 'Frozen Shoulder',
    rating: 5,
    text: "After 8 months of unbearable shoulder pain, I found NeuraSpine. Within 6 weeks of treatment, I regained full range of motion. The team is incredibly professional and caring. Highly recommend to anyone suffering from shoulder issues.",
    avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150',
  },
  {
    name: 'Ahmed Raza',
    location: 'Gulberg, Lahore',
    condition: 'Back Pain',
    rating: 5,
    text: "I had chronic lower back pain for years and had almost given up. NeuraSpine's evidence-based approach changed everything. The physiotherapists here truly understand the science of pain. I'm now living pain-free for the first time in years.",
    avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=150',
  },
  {
    name: 'Fatima Khan',
    location: 'Model Town, Lahore',
    condition: 'Sports Injury',
    rating: 5,
    text: "As a professional athlete, I needed fast and effective rehabilitation after my ACL tear. NeuraSpine got me back on the field in record time with their sport-specific protocols. The facility is world-class and the staff is exceptional.",
    avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150',
  },
  {
    name: 'Tariq Mahmood',
    location: 'Johar Town, Lahore',
    condition: 'Stroke Rehabilitation',
    rating: 5,
    text: "My father had a stroke and we were devastated. NeuraSpine's neuro rehabilitation team gave us hope. After 3 months of intensive therapy, my father regained significant motor function. The dedication of the team is truly remarkable.",
    avatar: 'https://images.pexels.com/photos/1516680/pexels-photo-1516680.jpeg?auto=compress&cs=tinysrgb&w=150',
  },
  {
    name: 'Ayesha Butt',
    location: 'Defence, Lahore',
    condition: 'Neck Pain',
    rating: 5,
    text: "I was suffering from severe cervical spondylosis causing constant headaches and neck pain. The treatment at NeuraSpine was thorough and the results were phenomenal. The modern equipment and expert therapists make all the difference.",
    avatar: 'https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg?auto=compress&cs=tinysrgb&w=150',
  },
];

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} size={14} className="fill-amber-400 text-amber-400" />
      ))}
    </div>
  );
}

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0);
  const [paused, setPaused] = useState(false);
  const headingRef = useRef(null);
  const inView = useInView(headingRef, { once: true, margin: '-100px' });

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setDirection(1);
      setCurrent(c => (c + 1) % testimonials.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [paused]);

  const go = (dir: number) => {
    setDirection(dir);
    setCurrent(c => (c + dir + testimonials.length) % testimonials.length);
  };

  const variants = {
    enter: (dir: number) => ({ x: dir > 0 ? 100 : -100, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir: number) => ({ x: dir > 0 ? -100 : 100, opacity: 0 }),
  };

  const t = testimonials[current];

  return (
    <section id="testimonials" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          ref={headingRef}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="section-tag mb-4 justify-center">Patient Stories</span>
          <h2 className="font-poppins font-extrabold text-4xl sm:text-5xl text-charcoal mb-4">
            What Our Patients{' '}
            <span className="text-purple">Say</span>
          </h2>
          <p className="font-inter text-brand-muted text-lg max-w-2xl mx-auto">
            Real stories of recovery and transformation from our patients.
          </p>
        </motion.div>

        {/* Carousel */}
        <div
          className="max-w-4xl mx-auto"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="relative">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={current}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="bg-white border border-brand-border rounded-3xl p-8 sm:p-12 relative shadow-[0_8px_40px_rgba(89,46,140,0.08)]"
              >
                {/* Quote icon */}
                <div className="absolute top-8 right-8 text-purple/15">
                  <Quote size={60} />
                </div>

                <div className="flex flex-col sm:flex-row gap-6 items-start sm:items-center mb-6">
                  <img
                    src={t.avatar}
                    alt={t.name}
                    className="w-16 h-16 rounded-2xl object-cover flex-shrink-0 ring-4 ring-purple/10"
                  />
                  <div>
                    <div className="font-poppins font-bold text-lg text-charcoal">{t.name}</div>
                    <div className="font-inter text-brand-muted text-sm">{t.location}</div>
                    <div className="flex items-center gap-3 mt-1">
                      <Stars count={t.rating} />
                      <span className="text-xs font-inter text-purple font-medium bg-purple/8 px-2 py-0.5 rounded-full">
                        {t.condition}
                      </span>
                    </div>
                  </div>
                </div>

                <p className="font-inter text-brand-text text-base sm:text-lg leading-relaxed italic">
                  "{t.text}"
                </p>
              </motion.div>
            </AnimatePresence>

            {/* Navigation */}
            <div className="flex items-center justify-between mt-8">
              <div className="flex gap-3">
                <button
                  onClick={() => go(-1)}
                  className="w-11 h-11 rounded-full border-2 border-brand-border flex items-center justify-center text-brand-muted hover:border-purple hover:text-purple transition-all duration-300 hover:shadow-md"
                >
                  <ChevronLeft size={20} />
                </button>
                <button
                  onClick={() => go(1)}
                  className="w-11 h-11 rounded-full border-2 border-brand-border flex items-center justify-center text-brand-muted hover:border-purple hover:text-purple transition-all duration-300 hover:shadow-md"
                >
                  <ChevronRight size={20} />
                </button>
              </div>

              {/* Dots */}
              <div className="flex gap-2">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => { setDirection(i > current ? 1 : -1); setCurrent(i); }}
                    className={`rounded-full transition-all duration-300 ${
                      i === current ? 'w-8 h-2.5 bg-purple' : 'w-2.5 h-2.5 bg-brand-border hover:bg-purple/40'
                    }`}
                  />
                ))}
              </div>

              {/* Count */}
              <div className="font-poppins text-sm text-brand-muted">
                <span className="text-purple font-semibold">{current + 1}</span>
                <span> / {testimonials.length}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Mini testimonial grid below */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-12">
          {testimonials.slice(0, 3).map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-brand-bg rounded-2xl p-5 border border-brand-border"
            >
              <Stars count={5} />
              <p className="font-inter text-brand-muted text-sm mt-3 leading-relaxed line-clamp-3">"{t.text}"</p>
              <div className="flex items-center gap-2 mt-3">
                <img src={t.avatar} alt={t.name} className="w-8 h-8 rounded-full object-cover" />
                <span className="font-poppins font-semibold text-charcoal text-xs">{t.name}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
