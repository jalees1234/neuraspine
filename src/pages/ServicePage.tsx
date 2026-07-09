import { useEffect } from 'react';
import { useNavigate, useParams } from '../lib/router';
import { motion } from 'framer-motion';
import { useIsTouchDevice } from '../lib/useIsTouchDevice';
import {
  ArrowLeft, Clock, Calendar, CheckCircle2, Activity,
  HeartPulse, Target, Sparkles, Phone, ArrowRight
} from 'lucide-react';
import { getServiceBySlug, services } from '../lib/services';

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] },
};

const staggerContainer = {
  animate: { transition: { staggerChildren: 0.1 } },
};

export default function ServicePage() {
  const navigate = useNavigate();
  const { slug } = useParams<{ slug: string }>();
  const service = getServiceBySlug(slug || '');
  const isTouchDevice = useIsTouchDevice();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [slug]);

  if (!service) {
    return (
      <div className="min-h-screen bg-brand-bg flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <h1 className="font-poppins font-bold text-4xl text-charcoal mb-4">Service Not Found</h1>
          <p className="font-inter text-brand-muted mb-8">The service you're looking for doesn't exist.</p>
          <button onClick={() => navigate('/')} className="btn-primary">
            Back to Home
          </button>
        </motion.div>
      </div>
    );
  }

  const otherServices = services.filter((s) => s.slug !== slug).slice(0, 3);

  const currentSlug = slug || '';

  return (
    <div className="min-h-screen bg-brand-bg">
      {/* Hero */}
      <section className="relative min-h-[55vh] sm:min-h-[70vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0 bg-charcoal" />
        <div className="absolute inset-0 z-0">
          <img
            src={service.image}
            alt={service.title}
            className={`w-full h-full object-center ${isTouchDevice ? 'object-contain' : 'object-cover'}`}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-charcoal/95 via-charcoal/80 to-charcoal/60" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 relative z-10">
          <motion.button
            onClick={() => navigate('/')}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
            className="flex items-center gap-2 text-white/60 hover:text-white font-inter text-sm transition-colors duration-300 mb-8"
          >
            <ArrowLeft size={16} />
            Back to Services
          </motion.button>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            <div className="inline-flex items-center gap-2 bg-purple/20 backdrop-blur-sm text-purple-300 text-sm font-poppins font-semibold px-4 py-2 rounded-full mb-6">
              <Activity size={14} />
              {service.tag}
            </div>

            <h1 className="font-poppins font-extrabold text-4xl sm:text-5xl lg:text-6xl text-white mb-4 leading-tight">
              {service.title}
            </h1>
            <p className="font-poppins text-xl sm:text-2xl text-purple-200 mb-6">
              {service.tagline}
            </p>
            <p className="font-inter text-white/70 text-lg max-w-2xl leading-relaxed">
              {service.descriptionShort}
            </p>

            <div className="flex flex-wrap gap-4 mt-10">
              <motion.button
                onClick={() => navigate('/book?concern=' + encodeURIComponent(service.title.replace(' Treatment', '')))}
                className="btn-primary text-base px-8 py-4 flex items-center gap-2"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Book a Consultation
                <ArrowRight size={18} />
              </motion.button>
              <a
                href="tel:+923238719323"
                className="btn-outline border-white/30 text-white hover:bg-white hover:text-charcoal text-base px-6 py-4 flex items-center gap-2"
              >
                <Phone size={18} />
                Call Now
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Highlights Strip */}
      <section className="bg-charcoal py-6 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-1/4 w-64 h-64 rounded-full bg-purple/30 blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-48 h-48 rounded-full bg-purple/20 blur-3xl" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            className="flex flex-wrap justify-center gap-6 sm:gap-10"
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            {service.highlights.map((h) => (
              <motion.div
                key={h}
                variants={fadeInUp}
                className="flex items-center gap-2 text-white/80"
              >
                <Sparkles size={16} className="text-purple" />
                <span className="font-inter text-sm font-medium">{h}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Treatment Details */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Main Content */}
            <div className="lg:col-span-2">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <h2 className="font-poppins font-bold text-2xl text-charcoal mb-6 flex items-center gap-3">
                  <span className="w-10 h-10 rounded-xl bg-purple/10 flex items-center justify-center">
                    <HeartPulse size={20} className="text-purple" />
                  </span>
                  Our Treatment Approach
                </h2>
                <div className="prose prose-lg prose-brand">
                  <p className="font-inter text-brand-text leading-relaxed text-base">
                    {service.treatmentApproach}
                  </p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="mt-12"
              >
                <h2 className="font-poppins font-bold text-2xl text-charcoal mb-6 flex items-center gap-3">
                  <span className="w-10 h-10 rounded-xl bg-brand-success/10 flex items-center justify-center">
                    <Target size={20} className="text-brand-success" />
                  </span>
                  Expected Benefits
                </h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  {service.benefits.map((b) => (
                    <motion.div
                      key={b}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4 }}
                      className="flex items-start gap-3 bg-white rounded-xl p-4 border border-brand-border"
                    >
                      <CheckCircle2 size={20} className="text-brand-success flex-shrink-0 mt-0.5" />
                      <span className="font-inter text-brand-text text-sm">{b}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="bg-white rounded-3xl shadow-lg border border-brand-border p-8 sticky top-24"
              >
                <h3 className="font-poppins font-bold text-lg text-charcoal mb-6">
                  Session Details
                </h3>

                <div className="space-y-5">
                  <div className="flex items-center gap-4 p-4 bg-brand-bg rounded-xl">
                    <div className="w-12 h-12 rounded-xl bg-purple/10 flex items-center justify-center flex-shrink-0">
                      <Clock size={22} className="text-purple" />
                    </div>
                    <div>
                      <p className="font-inter text-xs text-brand-muted uppercase tracking-wider">Duration</p>
                      <p className="font-poppins font-semibold text-charcoal">{service.duration}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 p-4 bg-brand-bg rounded-xl">
                    <div className="w-12 h-12 rounded-xl bg-purple/10 flex items-center justify-center flex-shrink-0">
                      <Calendar size={22} className="text-purple" />
                    </div>
                    <div>
                      <p className="font-inter text-xs text-brand-muted uppercase tracking-wider">Recommended</p>
                      <p className="font-poppins font-semibold text-charcoal">{service.sessions}</p>
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-brand-border">
                  <p className="font-inter text-brand-muted text-sm mb-4">
                    Ready to start your recovery journey?
                  </p>
                  <button
                    onClick={() => navigate('/book?concern=' + encodeURIComponent(service.title.replace(' Treatment', '')))}
                    className="btn-primary w-full flex items-center justify-center gap-2"
                  >
                    Book Now
                    <ArrowRight size={16} />
                  </button>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Other Services */}
      <section className="py-20 bg-brand-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="font-poppins font-bold text-2xl text-charcoal mb-2">
              Explore Other Services
            </h2>
            <p className="font-inter text-brand-muted">
              Discover more ways we can help you recover and thrive.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-3 gap-6">
            {otherServices.map((s) => (
              <motion.button
                key={s.slug}
                onClick={() => navigate('/service/' + s.slug)}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                whileHover={{ y: -4 }}
                className="group bg-white rounded-2xl overflow-hidden border border-brand-border text-left shadow-sm hover:shadow-lg transition-all duration-300"
              >
                <div className="relative h-40 overflow-hidden">
                  <img
                    src={s.image}
                    alt={s.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/40 to-transparent" />
                </div>
                <div className="p-5">
                  <p className="font-poppins font-semibold text-charcoal group-hover:text-purple transition-colors">
                    {s.title}
                  </p>
                  <p className="font-inter text-brand-muted text-xs mt-1 line-clamp-2">
                    {s.descriptionShort}
                  </p>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
