import { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from '../lib/router';
import { motion, AnimatePresence } from 'framer-motion';
import {
  User, Phone, Mail, Calendar, Clock, FileText,
  ArrowLeft, CheckCircle2, AlertCircle, ChevronDown, Users
} from 'lucide-react';
import { collection, addDoc } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { notifySupabaseEvent } from '../lib/notify';
import SEO from '../components/SEO';
import Navbar from '../components/Navbar';

const concerns = [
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
  "Fibromyalgia",
  "Dry Needling",
  "Electrotherapy",
];

const timeSlots = [
  '11:00 AM', '12:00 PM', '01:00 PM', '02:00 PM', '03:00 PM',
  '04:00 PM', '05:00 PM', '06:00 PM', '07:00 PM', '08:00 PM',
  '09:00 PM', '10:00 PM',
];

type FormState = {
  fullName: string;
  phone: string;
  email: string;
  age: string;
  gender: string;
  primaryConcern: string;
  preferredDate: string;
  timeSlot: string;
  problemDescription: string;
};

function FieldWrapper({ label, icon: Icon, children }: { label: string; icon: React.ElementType; children: React.ReactNode }) {
  return (
    <div>
      <label className="flex items-center gap-2 font-inter text-xs font-semibold uppercase tracking-wider text-brand-muted mb-2">
        <Icon size={13} className="text-purple" />
        {label}
      </label>
      {children}
    </div>
  );
}

const inputClass =
  'w-full border border-brand-border rounded-xl px-4 py-3 font-inter text-sm text-brand-text placeholder:text-brand-muted/50 bg-white transition-all duration-300 focus:outline-none focus:border-purple focus:shadow-[0_0_0_3px_rgba(89,46,140,0.1)]';

export default function BookAppointment() {
  const searchParams = useSearchParams();
  const navigate = useNavigate();

  const [form, setForm] = useState<FormState>({
    fullName: searchParams.get('name') || '',
    phone: searchParams.get('phone') || '',
    email: '',
    age: '',
    gender: '',
    primaryConcern: searchParams.get('concern') || '',
    preferredDate: searchParams.get('date') || '',
    timeSlot: '',
    problemDescription: '',
  });

  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const set = (key: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm(f => ({ ...f, [key]: e.target.value, ...(key === 'preferredDate' ? { timeSlot: '' } : {}) }));

  const today = new Date().toISOString().split('T')[0];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMsg('');

    try {
      await addDoc(collection(db, 'bookings'), {
        full_name: form.fullName,
        phone: form.phone,
        email: form.email || null,
        age: form.age ? parseInt(form.age, 10) : null,
        gender: form.gender || null,
        primary_concern: form.primaryConcern,
        preferred_date: form.preferredDate || null,
        time_slot: form.timeSlot || null,
        problem_description: form.problemDescription || null,
        created_at: new Date().toISOString(),
      });

      await notifySupabaseEvent({
        type: 'booking',
        payload: {
          fullName: form.fullName,
          phone: form.phone,
          email: form.email,
          age: form.age,
          gender: form.gender,
          primaryConcern: form.primaryConcern,
          preferredDate: form.preferredDate,
          timeSlot: form.timeSlot,
          problemDescription: form.problemDescription,
        },
      });

      setStatus('success');
    } catch (error) {
      console.error('Firestore booking insert failed', error, { form });
      setStatus('error');
      setErrorMsg('Something went wrong. Please try again or call us directly.');
    }
  };

  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  if (status === 'success') {
    return (
      <div className="min-h-screen bg-brand-bg flex items-center justify-center px-4 pt-20">
        <Navbar />
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.5, type: 'spring', stiffness: 200 }}
          className="bg-white rounded-3xl shadow-[0_20px_60px_rgba(89,46,140,0.12)] border border-brand-border p-10 sm:p-16 max-w-lg w-full text-center"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring', stiffness: 300 }}
            className="w-24 h-24 rounded-full bg-brand-success/10 flex items-center justify-center mx-auto mb-6"
          >
            <CheckCircle2 size={48} className="text-brand-success" />
          </motion.div>

          <h2 className="font-poppins font-extrabold text-3xl text-charcoal mb-3">Booking Confirmed!</h2>
          <p className="font-inter text-brand-muted text-base leading-relaxed mb-2">
            Thank you, <span className="font-semibold text-charcoal">{form.fullName}</span>!
          </p>
          <p className="font-inter text-brand-muted text-sm leading-relaxed mb-8">
            Your appointment request has been submitted. Our team will contact you on{' '}
            <span className="font-semibold text-purple">{form.phone}</span> within 2 hours to confirm your slot.
          </p>

          <div className="bg-brand-bg rounded-2xl p-5 text-left mb-8 space-y-2.5">
            {form.primaryConcern && (
              <div className="flex justify-between text-sm">
                <span className="font-inter text-brand-muted">Treatment</span>
                <span className="font-poppins font-semibold text-charcoal">{form.primaryConcern}</span>
              </div>
            )}
            {form.preferredDate && (
              <div className="flex justify-between text-sm">
                <span className="font-inter text-brand-muted">Date</span>
                <span className="font-poppins font-semibold text-charcoal">{form.preferredDate}</span>
              </div>
            )}
            {form.timeSlot && (
              <div className="flex justify-between text-sm">
                <span className="font-inter text-brand-muted">Time</span>
                <span className="font-poppins font-semibold text-charcoal">{form.timeSlot}</span>
              </div>
            )}
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={() => navigate('/')}
              className="btn-outline flex-1 flex items-center justify-center gap-2"
            >
              <ArrowLeft size={16} />
              Back to Home
            </button>
            <a
              href="https://wa.me/923238719323"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary flex-1 flex items-center justify-center gap-2"
            >
              WhatsApp Us
            </a>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-brand-bg">
      <Navbar />
      <SEO
        title="Book a Physiotherapy Consultation"
        description="Book a physiotherapy consultation at NeuraSpine in Lahore for back pain, sciatica, neck pain, sports injuries, stroke rehab and more."
        keywords="book physiotherapy appointment Lahore, book physiotherapist appointment, physiotherapy consultation Lahore"
        path="/book"
      />
      {/* Header */}
      <div className="bg-brand-bg pt-20">
        <div className="bg-charcoal relative overflow-hidden">
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-purple/10 blur-3xl -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full bg-purple/8 blur-3xl translate-y-1/2 -translate-x-1/2" />
          </div>

          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-10">
            <motion.button
              onClick={() => navigate('/')}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4 }}
              className="flex items-center gap-2 text-white/60 hover:text-white font-inter text-sm transition-colors duration-300 mb-8"
            >
              <ArrowLeft size={16} />
              Back to Home
            </motion.button>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <h1 className="font-poppins font-extrabold text-3xl sm:text-4xl text-white mb-2">
                Schedule a Consultation
              </h1>
              <p className="font-inter text-white/60 text-base">
                Fill in your details below to book your session instantly.
              </p>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Form */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-white rounded-3xl shadow-[0_8px_40px_rgba(89,46,140,0.08)] border border-brand-border overflow-hidden"
        >
          <form onSubmit={handleSubmit} className="p-8 sm:p-10">
            {/* Error */}
            <AnimatePresence>
              {status === 'error' && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="flex items-start gap-3 bg-red-50 border border-red-200 rounded-2xl px-4 py-4 mb-6"
                >
                  <AlertCircle size={18} className="text-red-500 flex-shrink-0 mt-0.5" />
                  <p className="font-inter text-red-700 text-sm">{errorMsg}</p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Section: Personal Info */}
            <div className="mb-8">
              <h2 className="font-poppins font-bold text-charcoal text-base mb-5 pb-2 border-b border-brand-border flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-purple text-white text-xs flex items-center justify-center font-bold">1</span>
                Personal Information
              </h2>
              <div className="grid sm:grid-cols-2 gap-5">
                <FieldWrapper label="Full Name" icon={User}>
                  <input
                    type="text"
                    placeholder="e.g. Ahmed Ali"
                    value={form.fullName}
                    onChange={set('fullName')}
                    required
                    className={inputClass}
                  />
                </FieldWrapper>

                <FieldWrapper label="Phone Number (For WhatsApp)" icon={Phone}>
                  <input
                    type="tel"
                    placeholder="+92 300 0000000"
                    value={form.phone}
                    onChange={set('phone')}
                    required
                    className={inputClass}
                  />
                </FieldWrapper>

                <FieldWrapper label="Email Address" icon={Mail}>
                  <input
                    type="email"
                    placeholder="e.g. ahmed@gmail.com"
                    value={form.email}
                    onChange={set('email')}
                    className={inputClass}
                  />
                </FieldWrapper>

                <FieldWrapper label="Age" icon={User}>
                  <input
                    type="number"
                    placeholder="e.g. 35"
                    value={form.age}
                    onChange={set('age')}
                    min={1}
                    max={120}
                    className={inputClass}
                  />
                </FieldWrapper>

                <FieldWrapper label="Gender" icon={Users}>
                  <div className="relative">
                    <select
                      value={form.gender}
                      onChange={set('gender')}
                      className={`${inputClass} appearance-none pr-10`}
                    >
                      <option value="">Select Gender</option>
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                    </select>
                    <ChevronDown size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-brand-muted pointer-events-none" />
                  </div>
                </FieldWrapper>
              </div>
            </div>

            {/* Section: Appointment Details */}
            <div className="mb-8">
              <h2 className="font-poppins font-bold text-charcoal text-base mb-5 pb-2 border-b border-brand-border flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-purple text-white text-xs flex items-center justify-center font-bold">2</span>
                Appointment Details
              </h2>
              <div className="grid sm:grid-cols-2 gap-5">
                <FieldWrapper label="Primary Concern" icon={FileText}>
                  <div className="relative">
                    <select
                      value={form.primaryConcern}
                      onChange={set('primaryConcern')}
                      required
                      className={`${inputClass} appearance-none pr-10`}
                    >
                      <option value="">Select Concern</option>
                      {concerns.map(c => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                    <ChevronDown size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-brand-muted pointer-events-none" />
                  </div>
                </FieldWrapper>

                <FieldWrapper label="Preferred Date" icon={Calendar}>
                  <input
                    type="date"
                    value={form.preferredDate}
                    onChange={set('preferredDate')}
                    min={today}
                    className={inputClass}
                  />
                </FieldWrapper>

                <FieldWrapper label="Time Slot" icon={Clock}>
                  <div className="relative">
                    <select
                      value={form.timeSlot}
                      onChange={set('timeSlot')}
                      disabled={!form.preferredDate}
                      className={`${inputClass} appearance-none pr-10 ${!form.preferredDate ? 'opacity-50 cursor-not-allowed' : ''}`}
                    >
                      <option value="">{form.preferredDate ? 'Select time slot' : 'Select date first'}</option>
                      {form.preferredDate && timeSlots.map(t => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </select>
                    <ChevronDown size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-brand-muted pointer-events-none" />
                  </div>
                </FieldWrapper>
              </div>
            </div>

            {/* Section: Problem Description */}
            <div className="mb-8">
              <h2 className="font-poppins font-bold text-charcoal text-base mb-5 pb-2 border-b border-brand-border flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-purple text-white text-xs flex items-center justify-center font-bold">3</span>
                Problem Description
              </h2>
              <FieldWrapper label="Describe Your Problem" icon={FileText}>
                <textarea
                  placeholder="Tell us about your symptoms, how long you've had them, and anything else that might help us prepare for your session..."
                  value={form.problemDescription}
                  onChange={set('problemDescription')}
                  rows={5}
                  className={`${inputClass} resize-none`}
                />
              </FieldWrapper>
            </div>

            {/* Submit */}
            <motion.button
              type="submit"
              disabled={status === 'loading'}
              className="btn-primary w-full py-4 text-base flex items-center justify-center gap-3"
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
            >
              {status === 'loading' ? (
                <>
                  <svg className="animate-spin w-5 h-5" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                  </svg>
                  Confirming Your Booking...
                </>
              ) : (
                <>
                  <CheckCircle2 size={20} />
                  Confirm Booking
                </>
              )}
            </motion.button>

            <p className="font-inter text-brand-muted text-xs text-center mt-4">
              By confirming, you agree to be contacted by our team on the provided phone number.
              Questions? Call us at{' '}
              <a href="tel:+923238719323" className="text-purple hover:underline">+92 323 8719323</a>
            </p>
          </form>
        </motion.div>
      </div>
    </div>
  );
}
