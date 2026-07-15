import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import WhatsAppButton from '../components/WhatsAppButton';
import ScrollProgress from '../components/ScrollProgress';
import SEO from '../components/SEO';
import { motion } from 'framer-motion';

export default function WhyUsPage() {
  return (
    <>
      <SEO
        title="Why Choose NeuraSpine for Physiotherapy"
        description="Discover why NeuraSpine is a preferred physiotherapy clinic in Lahore for personalized care, evidence-based rehab, and lasting results."
        keywords="best physiotherapy clinic Lahore, physiotherapy near me, evidence-based physiotherapy Lahore, personalized rehabilitation"
        path="/why-us"
      />
      <ScrollProgress />
      <Navbar />
      <main className="pt-24 bg-brand-bg">
        <section className="py-16 sm:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-12"
            >
              <span className="section-tag mb-4">Why NeuraSpine</span>
              <h1 className="font-poppins font-extrabold text-4xl sm:text-5xl text-charcoal mb-6">
                Why <span className="text-purple">NeuraSpine</span>
              </h1>
              <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-8 items-start">
                <div className="font-inter text-brand-muted text-lg leading-relaxed space-y-6">
                  <p>
                    Pain may bring you in, but it should never define how you live.
                  </p>

                  <p>
                    Every person who walks through our doors has a different story. It may be a parent wanting to lift their child without pain, someone recovering after surgery, or an individual taking their first confident steps after a neurological condition. Every story deserves an approach that is just as individual.
                  </p>

                  <p>
                    Recovery begins with understanding. We take the time to identify the underlying cause of your condition, understand your goals, and explain every step of your rehabilitation in clear, simple language. When you understand your condition, you become an active partner in your recovery—not just a patient receiving treatment.
                  </p>

                  <p>
                    Your rehabilitation plan is designed specifically for you, combining evidence-based physiotherapy, hands-on treatment, targeted exercise, and movement-focused rehabilitation to help you recover safely, confidently, and with lasting results. Every recommendation has a purpose. Every session is focused on helping you move closer to the life you want to return to.
                  </p>

                  <p>
                    Success is not measured by the number of appointments you attend. It is measured by your ability to move with confidence, return to the activities you enjoy, and live independently without unnecessary limitations. That is the outcome we work towards with every patient, every day.
                  </p>

                  <p>
                    Because rehabilitation is about more than reducing pain.
                  </p>

                  <p>
                    It's about getting your life back.
                  </p>

                  <p>
                    Beyond the Pain.
                  </p>
                </div>

                <div className="rounded-3xl overflow-hidden border border-brand-border bg-white shadow-sm">
                  <img
                    src="/images/clinic.jpg"
                    alt="Physiotherapy treatment session"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover min-h-[320px]"
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
