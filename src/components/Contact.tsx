import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Send, CheckCircle2 } from 'lucide-react';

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

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', treatment: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1500);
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
                      57 Sector L,<br />DHA Phase 6, Lahore,<br />Pakistan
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
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3403.6!2d74.3801!3d31.4758!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sDHA+Phase+6+Lahore!5e0!3m2!1sen!2spk!4v1"
                  width="100%"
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
            <div className="p-8 sm:p-12 lg:p-14 bg-white/[0.03] border-l border-white/10">
              <h3 className="font-poppins font-bold text-white text-2xl mb-2">Send an Instant Message</h3>
              <p className="font-inter text-white/50 text-sm mb-8">
                Our patient relationship team answers all clinical questions within 2 hours.
              </p>

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-16"
                >
                  <div className="w-20 h-20 rounded-full bg-brand-success/15 flex items-center justify-center mx-auto mb-5">
                    <CheckCircle2 size={36} className="text-brand-success" />
                  </div>
                  <p className="font-poppins font-bold text-white text-xl mb-2">Message Sent!</p>
                  <p className="font-inter text-white/60 text-sm">We'll get back to you within 2 hours.</p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-6 btn-primary"
                  >
                    Send Another
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-inter text-white/50 text-xs uppercase tracking-wider mb-1.5">Your Name</label>
                      <input
                        type="text"
                        placeholder="e.g. Ahmed Ali"
                        value={form.name}
                        onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                        required
                        className="w-full bg-white/8 border border-white/10 rounded-xl px-4 py-3 font-inter text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-purple/60 focus:shadow-[0_0_0_3px_rgba(89,46,140,0.15)] transition-all duration-300"
                      />
                    </div>
                    <div>
                      <label className="block font-inter text-white/50 text-xs uppercase tracking-wider mb-1.5">Email Address</label>
                      <input
                        type="email"
                        placeholder="e.g. ahmed@gmail.com"
                        value={form.email}
                        onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                        required
                        className="w-full bg-white/8 border border-white/10 rounded-xl px-4 py-3 font-inter text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-purple/60 focus:shadow-[0_0_0_3px_rgba(89,46,140,0.15)] transition-all duration-300"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-inter text-white/50 text-xs uppercase tracking-wider mb-1.5">Phone Number</label>
                      <input
                        type="tel"
                        placeholder="+92 300 0000000"
                        value={form.phone}
                        onChange={e => setForm(f => ({ ...f, phone: e.target.value }))}
                        className="w-full bg-white/8 border border-white/10 rounded-xl px-4 py-3 font-inter text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-purple/60 focus:shadow-[0_0_0_3px_rgba(89,46,140,0.15)] transition-all duration-300"
                      />
                    </div>
                    <div>
                      <label className="block font-inter text-white/50 text-xs uppercase tracking-wider mb-1.5">Treatment</label>
                      <select
                        value={form.treatment}
                        onChange={e => setForm(f => ({ ...f, treatment: e.target.value }))}
                        className="w-full bg-white/8 border border-white/10 rounded-xl px-4 py-3 font-inter text-sm text-white/80 focus:outline-none focus:border-purple/60 focus:shadow-[0_0_0_3px_rgba(89,46,140,0.15)] transition-all duration-300"
                        style={{ background: 'rgba(255,255,255,0.08)' }}
                      >
                        <option value="" style={{ background: '#1e1e26' }}>Select treatment</option>
                        {treatments.map(t => (
                          <option key={t} value={t} style={{ background: '#1e1e26' }}>{t}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block font-inter text-white/50 text-xs uppercase tracking-wider mb-1.5">Inquiry Details</label>
                    <textarea
                      placeholder="Tell us about your back/neck pain or rehabilitation requirement..."
                      value={form.message}
                      onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                      rows={4}
                      required
                      className="w-full bg-white/8 border border-white/10 rounded-xl px-4 py-3 font-inter text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-purple/60 focus:shadow-[0_0_0_3px_rgba(89,46,140,0.15)] transition-all duration-300 resize-none"
                    />
                  </div>

                  <motion.button
                    type="submit"
                    disabled={loading}
                    className="btn-primary w-full py-4 flex items-center justify-center gap-2 mt-2"
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                  >
                    {loading ? (
                      <svg className="animate-spin w-5 h-5" viewBox="0 0 24 24" fill="none">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                      </svg>
                    ) : (
                      <>
                        <Send size={18} />
                        Send Message
                      </>
                    )}
                  </motion.button>
                </form>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
