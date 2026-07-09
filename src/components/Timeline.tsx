import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { MessageSquare, ClipboardCheck, Search, Heart, TrendingUp } from 'lucide-react';

const steps = [
  {
    icon: MessageSquare,
    step: '01',
    title: 'Consultation',
    description: 'Initial discussion about your pain, medical history, and recovery goals with our clinical team.',
    color: 'from-purple/15 to-purple/5',
  },
  {
    icon: ClipboardCheck,
    step: '02',
    title: 'Assessment',
    description: 'Comprehensive physical assessment to evaluate your strength, flexibility, and functional limitations.',
    color: 'from-purple/20 to-purple/8',
  },
  {
    icon: Search,
    step: '03',
    title: 'Diagnosis',
    description: 'Precise clinical diagnosis identifying the root cause of your pain or movement disorder.',
    color: 'from-purple/25 to-purple/12',
  },
  {
    icon: Heart,
    step: '04',
    title: 'Treatment',
    description: 'Personalized evidence-based treatment plan executed by expert physiotherapists using modern techniques.',
    color: 'from-purple/30 to-purple/15',
  },
  {
    icon: TrendingUp,
    step: '05',
    title: 'Recovery',
    description: 'Monitored progress with ongoing plan adjustments to ensure optimal and lasting recovery outcomes.',
    color: 'from-purple/35 to-purple/20',
  },
];

export default function Timeline() {
  const headingRef = useRef(null);
  const inView = useInView(headingRef, { once: true, margin: '-100px' });

  return (
    <section className="py-24 bg-brand-bg overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          ref={headingRef}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="section-tag mb-4 justify-center">Our Process</span>
          <h2 className="font-poppins font-extrabold text-4xl sm:text-5xl text-charcoal mb-4">
            Your Recovery{' '}
            <span className="text-purple">Journey</span>
          </h2>
          <p className="font-inter text-brand-muted text-lg max-w-2xl mx-auto">
            A structured, patient-centered approach from your first appointment to full recovery.
          </p>
        </motion.div>

        {/* Desktop timeline */}
        <div className="hidden lg:block relative">
          {/* Connecting line */}
          <div className="absolute top-16 left-[10%] right-[10%] h-0.5 bg-gradient-to-r from-purple/20 via-purple/50 to-purple/20" />

          <div className="grid grid-cols-5 gap-4">
            {steps.map((s, i) => {
              const Icon = s.icon;
              return (
                <motion.div
                  key={s.step}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.6, delay: i * 0.15 }}
                  className="flex flex-col items-center text-center relative"
                >
                  {/* Step circle */}
                  <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${s.color} border-2 border-purple/20 flex items-center justify-center mb-6 relative z-10 shadow-lg`}>
                    <Icon size={24} className="text-purple" />
                    <div className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-purple text-white text-xs font-poppins font-bold flex items-center justify-center">
                      {s.step}
                    </div>
                  </div>

                  <h3 className="font-poppins font-bold text-base text-charcoal mb-2">{s.title}</h3>
                  <p className="font-inter text-brand-muted text-xs leading-relaxed">{s.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Mobile timeline */}
        <div className="lg:hidden relative">
          {/* Vertical line */}
          <div className="absolute left-7 top-0 bottom-0 w-0.5 bg-gradient-to-b from-purple/20 via-purple/50 to-purple/20" />

          <div className="space-y-8">
            {steps.map((s, i) => {
              const Icon = s.icon;
              return (
                <motion.div
                  key={s.step}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  className="flex gap-6 relative pl-16"
                >
                  {/* Circle */}
                  <div className={`absolute left-0 top-0 w-14 h-14 rounded-full bg-gradient-to-br ${s.color} border-2 border-purple/20 flex items-center justify-center shadow-md`}>
                    <Icon size={20} className="text-purple" />
                  </div>

                  <div className="pt-1">
                    <div className="font-poppins font-bold text-purple text-xs mb-1">Step {s.step}</div>
                    <h3 className="font-poppins font-bold text-base text-charcoal mb-1">{s.title}</h3>
                    <p className="font-inter text-brand-muted text-sm leading-relaxed">{s.description}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
