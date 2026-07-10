import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowRight, Activity } from 'lucide-react';
import { useNavigate } from '../lib/router';
import { useIsTouchDevice } from '../lib/useIsTouchDevice';
import { services } from '../lib/services';

function ServiceCard({ slug, title, description, image, tag, index }: {
  slug: string; title: string; description: string; image: string; tag: string; index: number;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const navigate = useNavigate();
  const isTouchDevice = useIsTouchDevice();
  const canAnimate = isTouchDevice === false;

  return (
    <motion.div
      ref={ref}
      initial={canAnimate ? { opacity: 0, y: 40 } : undefined}
      animate={canAnimate ? (inView ? { opacity: 1, y: 0 } : {}) : undefined}
      transition={{ duration: canAnimate ? 0.6 : 0.1, delay: canAnimate ? (index % 4) * 0.1 : 0, ease: [0.25, 0.46, 0.45, 0.94] }}
      onClick={() => navigate('/service/' + slug)}
      className="group bg-white rounded-2xl overflow-hidden border border-brand-border card-hover cursor-pointer"
    >
      {/* Image */}
      <div className="relative h-52 overflow-hidden">
        <img
          src={image}
          alt={title}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/50 via-transparent to-transparent" />

        {/* Tag */}
        <div className="absolute top-4 left-4">
          <span className="inline-flex items-center gap-1.5 bg-white/90 backdrop-blur-sm text-purple text-xs font-poppins font-semibold px-3 py-1.5 rounded-full">
            <Activity size={11} />
            {tag}
          </span>
        </div>

        {/* Purple border animation on hover */}
        <div className="absolute inset-0 border-2 border-purple/0 group-hover:border-purple/30 transition-all duration-500 rounded-2xl" />
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="font-poppins font-bold text-lg text-charcoal mb-2 group-hover:text-purple transition-colors duration-300">
          {title}
        </h3>
        <p className="font-inter text-brand-muted text-sm leading-relaxed mb-4">
          {description}
        </p>
        <div className="flex items-center gap-1.5 text-purple font-poppins font-semibold text-sm">
          <span>Learn More</span>
          <ArrowRight
            size={15}
            className="transform transition-transform duration-300 group-hover:translate-x-1"
          />
        </div>
      </div>
    </motion.div>
  );
}

export default function Services({ showPageButton = true }: { showPageButton?: boolean }) {
  const headingRef = useRef(null);
  const headingInView = useInView(headingRef, { once: true, margin: '-100px' });
  const navigate = useNavigate();

  return (
    <section id="services" className="py-24 bg-brand-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          ref={headingRef}
          initial={{ opacity: 0, y: 30 }}
          animate={headingInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="section-tag mb-4 justify-center">
            <Activity size={14} />
            What We Treat
          </span>
          <h2 className="font-poppins font-extrabold text-4xl sm:text-5xl text-charcoal mb-4">
            Our Physiotherapy{' '}
            <span className="text-purple">Services</span>
          </h2>
          <p className="font-inter text-brand-muted text-lg max-w-2xl mx-auto">
            Comprehensive rehabilitation and physiotherapy treatments tailored for every patient.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((s, i) => (
            <ServiceCard
              key={s.slug}
              slug={s.slug}
              title={s.title}
              description={s.descriptionShort}
              image={s.image}
              tag={s.tag}
              index={i}
            />
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-12"
        >
          {showPageButton && (
            <button
              onClick={() => navigate('/services')}
              className="btn-outline text-base px-8 py-4"
            >
              View Advanced Services
            </button>
          )}
          <button
            onClick={() => navigate('/book')}
            className="btn-primary text-base px-8 py-4"
          >
            Book a Consultation
          </button>
        </motion.div>
      </div>
    </section>
  );
}
