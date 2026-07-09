import { useEffect } from 'react';
import { useNavigate, useParams } from '../lib/router';
import { motion } from 'framer-motion';
import {
  ArrowLeft, Clock, Calendar, CheckCircle2, Activity,
  HeartPulse, Target, Sparkles, Phone, ArrowRight
} from 'lucide-react';
import { getServiceBySlug, services } from '../lib/services';

export default function ServicePage() {
  const navigate = useNavigate();
  const { slug } = useParams<{ slug: string }>();
  const service = getServiceBySlug(slug || '');
  //const isTouchDevice = useIsTouchDevice();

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

  return (
    <div className="min-h-screen bg-brand-bg">
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 xl:grid-cols-[1.05fr_0.95fr] items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="relative rounded-[2rem] overflow-hidden bg-white shadow-[0_30px_90px_rgba(23,0,81,0.12)]"
            >
              <div className="relative overflow-hidden rounded-3xl">
  <img
    src={service.image}
    alt={service.title}
    className="w-full h-[220px] object-cover object-center sm:h-[480px]"
  />
  <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
  
  {/* Shrunk container: Changed left/right pins to max-w, reduced padding to p-4 */}
  <div className="absolute left-4 bottom-4 max-w-[calc(100%-32px)] sm:max-w-xl rounded-2xl bg-white/90 border border-white shadow-md p-4 backdrop-blur-xl">
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div>
        <div className="text-[10px] uppercase tracking-[0.2em] text-purple font-semibold mb-1">
          {service.tag}
        </div>
        {/* Reduced heading sizes from text-3xl to text-xl */}
        <h2 className="font-poppins text-xl sm:text-2xl text-charcoal font-extrabold leading-tight">
          {service.title}
        </h2>
        {/* Reduced paragraph margin and max width */}
        <p className="font-inter text-xs text-brand-muted mt-1.5 max-w-sm">
          {service.tagline}
        </p>
      </div>
      {/* Scaled down the right side-badge slightly */}
      <div className="hidden sm:block rounded-2xl bg-brand-bg/90 border border-brand-border px-3 py-2 text-xs text-brand-muted">
        {service.duration}
        <span className="block mt-1 text-brand-text font-semibold">{service.sessions}</span>
      </div>
    </div>
  </div>
</div>

            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="space-y-8"
            >
              <button
                onClick={() => navigate('/')}
                className="inline-flex items-center gap-2 text-purple font-medium hover:text-purple-800 transition-colors"
              >
                <ArrowLeft size={18} />
                Back to Services
              </button>

              <div className="rounded-[2rem] bg-white border border-brand-border p-8 shadow-sm">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple/10 text-purple text-sm font-semibold uppercase tracking-[0.2em] mb-6">
                  <Activity size={16} />
                  {service.tag}
                </div>

                <h1 className="font-poppins font-extrabold text-4xl sm:text-5xl text-charcoal leading-tight">
                  {service.title}
                </h1>
                <p className="font-poppins text-xl text-brand-muted mt-5">
                  {service.tagline}
                </p>
                <p className="font-inter text-base text-brand-text leading-relaxed mt-6">
                  {service.descriptionShort}
                </p>

                <div className="grid gap-4 mt-8 sm:grid-cols-2">
                  {service.highlights.slice(0, 4).map((highlight) => (
                    <div key={highlight} className="flex items-start gap-3 rounded-3xl border border-brand-border bg-brand-bg p-4">
                      <Sparkles size={18} className="text-purple mt-1" />
                      <p className="font-inter text-sm text-brand-text leading-relaxed">{highlight}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                  <button
                    onClick={() => navigate('/book?concern=' + encodeURIComponent(service.title.replace(' Treatment', '')))}
                    className="btn-primary flex items-center justify-center gap-2 w-full sm:w-auto"
                  >
                    Book a Consultation
                    <ArrowRight size={18} />
                  </button>
                  <a
                    href="tel:+923238719323"
                    className="btn-outline w-full sm:w-auto text-center flex items-center justify-center gap-2"
                  >
                    <Phone size={18} />
                    Call Now
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-[2fr_1fr]">
            <div className="space-y-12">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="rounded-[2rem] bg-white border border-brand-border p-10 shadow-sm"
              >
                <div className="flex items-center gap-3 mb-6">
                  <span className="w-12 h-12 rounded-2xl bg-purple/10 flex items-center justify-center">
                    <HeartPulse size={22} className="text-purple" />
                  </span>
                  <div>
                    <p className="text-xs uppercase tracking-[0.22em] text-brand-muted">Our Treatment Approach</p>
                    <h2 className="font-poppins text-3xl text-charcoal font-bold mt-2">How we help you recover</h2>
                  </div>
                </div>
                <p className="font-inter text-base leading-relaxed text-brand-text">
                  {service.treatmentApproach}
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="grid gap-4 sm:grid-cols-2"
              >
                {service.benefits.map((benefit) => (
                  <div key={benefit} className="rounded-[2rem] bg-white border border-brand-border p-6 shadow-sm">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-11 h-11 rounded-2xl bg-brand-success/10 flex items-center justify-center">
                        <CheckCircle2 size={22} className="text-brand-success" />
                      </div>
                      <h3 className="font-poppins text-lg text-charcoal font-semibold">Benefit</h3>
                    </div>
                    <p className="font-inter text-sm leading-relaxed text-brand-text">
                      {benefit}
                    </p>
                  </div>
                ))}
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-8"
            >
              <div className="rounded-[2rem] bg-white border border-brand-border p-8 shadow-sm sticky top-24">
                <h3 className="font-poppins text-2xl text-charcoal font-bold mb-6">Session Details</h3>
                <div className="space-y-5">
                  <div className="flex items-center gap-4 rounded-3xl border border-brand-border bg-brand-bg p-5">
                    <div className="w-14 h-14 rounded-3xl bg-purple/10 flex items-center justify-center">
                      <Clock size={24} className="text-purple" />
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-[0.24em] text-brand-muted">Duration</p>
                      <p className="font-poppins font-semibold text-charcoal mt-1">{service.duration}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 rounded-3xl border border-brand-border bg-brand-bg p-5">
                    <div className="w-14 h-14 rounded-3xl bg-purple/10 flex items-center justify-center">
                      <Calendar size={24} className="text-purple" />
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-[0.24em] text-brand-muted">Recommended</p>
                      <p className="font-poppins font-semibold text-charcoal mt-1">{service.sessions}</p>
                    </div>
                  </div>
                </div>
                <div className="mt-8 pt-6 border-t border-brand-border">
                  <p className="font-inter text-sm text-brand-muted mb-4">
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
              </div>
            </motion.div>
          </div>
        </div>
      </section>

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
