import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { Star, ChevronLeft, ChevronRight, Quote, ExternalLink } from 'lucide-react';

const testimonials = [
  {
    name: 'Faiza Wahid',
    location: 'Google review',
    condition: 'Physiotherapy',
    rating: 5,
    text: "Honestly, one of the best physiotherapy experience I had so far. Dr. Muniba did not just treat my painful area but she actually finds out what’s causing the problem. She explained everything and gave her proper time. I could feel the difference after just few sessions. Definitely someone I would trust and recommend to my family and friends.",
    googleLink: 'https://share.google/keMABf3CcHSX2GOY5',
  },
  {
    name: 'Zahoor Akbar',
    location: 'Google review',
    condition: 'Disc Herniation',
    rating: 5,
    text: "I highly recommend Dr. Haseeb for physiotherapy treatment. I underwent therapy for a disc herniation, and his expertise, professionalism, and personalized approach made a significant difference in my recovery. He carefully explained each step of the treatment and provided effective exercises that helped reduce my pain and improve my mobility. Thanks to his dedication and support, I have seen remarkable progress and feel much better. Thank you, Dr. Haseeb, for your outstanding care.",
    googleLink: 'https://share.google/GATZG27lwy8UU1EDL',
  },
  {
    name: 'Anza Saqib',
    location: 'Google review',
    condition: 'Sports Rehabilitation',
    rating: 5,
    text: "Dr Haseeb and the whole team at Neuraspine are thorough professionals. I have been an athlete and am into weight training so have had painful spasms over the years and some injuries, I have always found the rehabilitative care at Neuraspine exemplary! I would definitely recommend it.",
    googleLink: 'https://share.google/3oOljhAhS3EDYh9Dd',
  },
  {
    name: 'Aiza yy',
    location: 'Google review',
    condition: 'Physiotherapy',
    rating: 5,
    text: "I recently visited NeuraSpine and i had an excellent experience at this physiotherapy clinic located in DHA Phase 6. The team is very skilled and professional. Dr. Muniba specifically is so good and friendly. She assessed the problem and create an individualised treatment plan. The environment was also very calming and clean. My overall experience is 10/10 ☺️",
    googleLink: 'https://share.google/Jk0eqMOEAgi5uAqA3',
  },
  {
    name: 'Sheikh Usman',
    location: 'Google review',
    condition: 'Knee Replacement Rehabilitation',
    rating: 5,
    text: "Very Skilled Clinic in town well equipped. Dr Haseeb is a well renowned physiotherapist He treats patients well according to their diseases. I had good experience with him. A very complex case of my mother Long stem Hinge TKR was managed well by him. Now She is is doing better. Has strong grip in his Field. Best Physiotherapist I have experienced so far. Highly Recommended.",
    googleLink: 'https://share.google/w4YpBdFR6zB4IZlVo',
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
                  <div className="w-16 h-16 rounded-2xl bg-purple/10 flex items-center justify-center flex-shrink-0 ring-4 ring-purple/10 font-poppins font-bold text-purple text-xl">
                    {t.name.charAt(0)}
                  </div>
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

                <a
                  href={t.googleLink}
                  target="_blank"
                  rel="noreferrer"
                  className="block group"
                  aria-label={`Read ${t.name}'s original Google review`}
                >
                  <p className="font-inter text-brand-text text-base sm:text-lg leading-relaxed italic group-hover:text-purple transition-colors">
                    "{t.text}"
                  </p>
                  <span className="inline-flex items-center gap-1.5 mt-4 font-inter text-sm font-semibold text-purple">
                    Read original review on Google <ExternalLink size={14} />
                  </span>
                </a>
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
            <motion.a
              href={t.googleLink}
              target="_blank"
              rel="noreferrer"
              aria-label={`Read ${t.name}'s original Google review`}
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
                <div className="w-8 h-8 rounded-full bg-purple/10 flex items-center justify-center font-poppins font-bold text-purple text-xs">
                  {t.name.charAt(0)}
                </div>
                <span className="font-poppins font-semibold text-charcoal text-xs">{t.name}</span>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
