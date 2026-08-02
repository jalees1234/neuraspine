import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Send, CheckCircle2 } from 'lucide-react';
import { collection, addDoc } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { notifySupabaseEvent } from '../lib/notify';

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

// Shared classes for form controls — dark translucent background,
// WHITE text, and a visibly lighter placeholder so nothing is white-on-white.
const inputClasses =
  'w-full bg-white/5 border border-white/15 rounded-xl px-4 py-3 font-inter text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-purple focus:bg-white/10 transition-colors duration-300';

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    treatment: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      await addDoc(collection(db, 'messages'), {
        name: form.name,
        email: form.email,
        phone: form.phone || null,
        treatment: form.treatment || null,
        message: form.message,
        created_at: new Date().toISOString(),
      });
    } catch (insertError) {
      console.error('Firestore messages insert failed', insertError, { form });
      setError('Unable to send your message right now. Please try again later.');
      setLoading(false);
      return;
    }

    await notifySupabaseEvent({
      type: 'contact_message',
      payload: {
        name: form.name,
        email: form.email,
        phone: form.phone,
        treatment: form.treatment,
        message: form.message,
      },
    });

    setLoading(false);
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-8 px-4 sm:px-6 lg:px-8 bg-brand-bg">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <span className="section-tag mb-4 justify-center">Get In Touch</span>
          <h2 className="font-poppins font-extrabold text-4xl sm:text-5xl text-charcoal mb-4">
            Visit <span className="text-purple">NeuraSpine</span> Today
          </h2>
          <p className="font-inter text-brand-muted text-lg max-w-2xl mx-auto">
            Our modern rehabilitation clinic is designed to provide a comfortable and evidence-based healing environment.
          </p>
        </motion.div>

        {/* Dark card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8 }}
          className="bg-charcoal rounded-3xl overflow-hidden shadow-[0_40px_100px_rgba(22,22,30,0.3)]"
        >
          <div className="grid lg:grid-cols-2">
            {/* Left: Info */}
            <div className="p-8 sm:p-12 lg:p-14">
              <div className="mb-10">
                <span className="inline-block text-purple font-poppins font-semibold text-xs uppercase tracking-widest mb-4">
                  Location & Support
                </span>
                <h3 className="font-poppins font-extrabold text-3xl sm:text-4xl text-white mb-4">
                  Visit NeuraSpine Today
                </h3>
                <p className="font-inter text-white/60 text-base leading-relaxed">
                  Our modern physical rehabilitation facility is designed for patient comfort, fitted with orthopedic examination zones and exercise arenas.
                </p>
              </div>

              <div className="space-y-6">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                  className="flex items-start gap-4"
                >
                  <div className="w-10 h-10 rounded-xl bg-purple/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <MapPin size={18} className="text-purple" />
                  </div>
                  <div>
                    <div className="font-poppins font-semibold text-white text-sm mb-1">Clinic Address</div>
                    <div className="font-inter text-white/60 text-sm leading-relaxed">
                      Plaza 57, 3rd Floor, Commercial Sector L <br></br> DHA Phase 6, Lahore, Pakistan
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="flex items-start gap-4"
                >
                  <div className="w-10 h-10 rounded-xl bg-purple/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Phone size={18} className="text-purple" />
                  </div>
                  <div>
                    <div className="font-poppins font-semibold text-white text-sm mb-1">Telephone / WhatsApp</div>
                    <a
                      href="tel:+923238719323"
                      className="font-inter text-white/60 text-sm hover:text-purple transition-colors duration-300"
                    >
                      +92 323 8719323
                    </a>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                  className="flex items-start gap-4"
                >
                  <div className="w-10 h-10 rounded-xl bg-purple/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Mail size={18} className="text-purple" />
                  </div>
                  <div>
                    <div className="font-poppins font-semibold text-white text-sm mb-1">Clinical Inquiries</div>
                    <a
                      href="mailto:neuraspinephysio@gmail.com"
                      className="font-inter text-white/60 text-sm hover:text-purple transition-colors duration-300"
                    >
                      neuraspinephysio@gmail.com
                    </a>
                  </div>
                </motion.div>
              </div>

              {/* Map */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="mt-10 rounded-2xl overflow-hidden border border-white/10"
                style={{ height: '200px' }}
              >
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3402.5987079273173!2d74.46620807463358!3d31.480223349126174!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391909b81691db85%3A0x2d55b9c40a042d21!2sNeuraSpine%20Physiotherapy%20and%20Wellness!5e0!3m2!1sen!2sus!4v1784651895465!5m2!1sen!2sus"                  width="100%"
                  height="200"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="NeuraSpine Location"
                  className="grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-500"
                />
              </motion.div>
            </div>

            {/* Right: Form */}
            <div className="bg-white/[0.03] p-8 sm:p-12 lg:p-14 border-t lg:border-t-0 lg:border-l border-white/10">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5 }}
                  className="h-full flex flex-col items-center justify-center text-center py-16"
                >
                  <div className="w-16 h-16 rounded-full bg-purple/20 flex items-center justify-center mb-6">
                    <CheckCircle2 size={32} className="text-purple" />
                  </div>
                  <h3 className="font-poppins font-bold text-2xl text-white mb-3">Message Sent</h3>
                  <p className="font-inter text-white/60 text-sm max-w-xs">
                    Thank you for reaching out. Our team will get back to you shortly to confirm your appointment details.
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setForm({ name: '', email: '', phone: '', treatment: '', message: '' });
                    }}
                    className="mt-8 font-poppins font-semibold text-sm text-purple hover:text-white transition-colors duration-300"
                  >
                    Send another message
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="mb-2">
                    <span className="inline-block text-purple font-poppins font-semibold text-xs uppercase tracking-widest mb-4">
                      Book an Appointment
                    </span>
                    <h3 className="font-poppins font-extrabold text-2xl sm:text-3xl text-white">
                      Send Us a Message
                    </h3>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="name" className="block font-inter text-xs text-white/50 mb-2">
                        Full Name
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        value={form.name}
                        onChange={handleChange}
                        placeholder="John Doe"
                        className={inputClasses}
                      />
                    </div>
                    <div>
                      <label htmlFor="phone" className="block font-inter text-xs text-white/50 mb-2">
                        Phone Number
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="+92 3XX XXXXXXX"
                        className={inputClasses}
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="email" className="block font-inter text-xs text-white/50 mb-2">
                      Email Address
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      className={inputClasses}
                    />
                  </div>

                  <div>
                    <label htmlFor="treatment" className="block font-inter text-xs text-white/50 mb-2">
                      Treatment Interested In
                    </label>
                    <select
                      id="treatment"
                      name="treatment"
                      value={form.treatment}
                      onChange={handleChange}
                      className={`${inputClasses} appearance-none cursor-pointer`}
                    >
                      <option value="" className="bg-charcoal text-white">
                        Select a treatment
                      </option>
                      {treatments.map((t) => (
                        <option key={t} value={t} className="bg-charcoal text-white">
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className="block font-inter text-xs text-white/50 mb-2">
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={4}
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Tell us a bit about your condition or what you're looking for..."
                      className={`${inputClasses} resize-none`}
                    />
                  </div>

                  {error && (
                    <p className="font-inter text-sm text-red-400 bg-red-400/10 border border-red-400/20 rounded-xl px-4 py-3">
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full flex items-center justify-center gap-2 bg-purple hover:bg-purple/90 disabled:opacity-60 disabled:cursor-not-allowed text-white font-poppins font-semibold text-sm rounded-xl px-6 py-4 transition-colors duration-300"
                  >
                    {loading ? 'Sending...' : 'Send Message'}
                    {!loading && <Send size={16} />}
                  </button>
                </form>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}