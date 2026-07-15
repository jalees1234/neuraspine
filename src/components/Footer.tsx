import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Facebook, Instagram, Twitter, Youtube } from 'lucide-react';

const services = [
  'Frozen Shoulder', 'Back Pain Treatment', 'Neck Pain Treatment',
  'Sports Injury','Women Health/Pelvic Floor Therapy', 'Post Surgery Rehab', 'Arthritis Management',
  'Stroke Rehabilitation', "Parkinson's Rehab",
];

const quickLinks = [
  { label: 'Home', href: '/' },
  { label: 'Physiotherapy Services', href: '/services' },
  { label: 'About NeuraSpine', href: '/about' },
  { label: 'Why Choose Us', href: '/why-us' },
  { label: 'Book Appointment', href: '/book' },
  { label: 'Contact', href: '/#contact' },
];

const socials = [
  { icon: Facebook, label: 'Facebook', href: '#' },
  { icon: Instagram, label: 'Instagram', href: '#' },
  { icon: Twitter, label: 'Twitter', href: '#' },
  { icon: Youtube, label: 'YouTube', href: '#' },
];

export default function Footer() {
  const handleLinkClick = (href: string, e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    if (href.startsWith('/')) {
      window.history.pushState({}, '', href);
      window.dispatchEvent(new PopStateEvent('popstate'));
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(href.slice(1));
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-charcoal text-white">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <img
              src="/PHYSIOTHERAPY_&_WELLNESS_2.png"
              alt="NeuraSpine"
              className="h-12 w-auto object-contain mb-4 brightness-0 invert opacity-90"
            />
            <p className="font-inter text-white/50 text-sm leading-relaxed mb-5">
              Evidence-based physiotherapy and rehabilitation clinic in DHA Phase 6, Lahore. Restoring movement and rebuilding lives for Years.
            </p>
            {/* Socials */}
            <div className="flex gap-3">
              {socials.map(s => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="w-9 h-9 rounded-lg bg-white/8 flex items-center justify-center text-white/50 hover:bg-purple hover:text-white transition-all duration-300"
                >
                  <s.icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-poppins font-semibold text-white text-sm uppercase tracking-wider mb-4">Quick Links</h4>
            <ul className="space-y-2.5">
              {quickLinks.map(l => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    onClick={e => handleLinkClick(l.href, e)}
                    className="font-inter text-white/50 text-sm hover:text-purple transition-colors duration-300"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-poppins font-semibold text-white text-sm uppercase tracking-wider mb-4">Our Services</h4>
            <ul className="space-y-2.5">
              {services.map(s => (
                <li key={s}>
                  <span className="font-inter text-white/50 text-sm">{s}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-poppins font-semibold text-white text-sm uppercase tracking-wider mb-4">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={16} className="text-purple mt-0.5 flex-shrink-0" />
                <span className="font-inter text-white/50 text-sm leading-relaxed">
                  57 Sector L, DHA Phase 6,<br />Lahore, Pakistan
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={16} className="text-purple flex-shrink-0" />
                <a href="tel:+923238719323" className="font-inter text-white/50 text-sm hover:text-purple transition-colors duration-300">
                  +92 323 8719323
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={16} className="text-purple flex-shrink-0" />
                <a href="mailto:neuraspinephysio@gmail.com" className="font-inter text-white/50 text-sm hover:text-purple transition-colors duration-300">
                  neuraspinephysio@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/8 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-inter text-white/30 text-xs text-center sm:text-left">
            &copy; {new Date().getFullYear()} NeuraSpine Physiotherapy & Wellness. All rights reserved.
          </p>
          <p className="font-inter text-white/30 text-xs">
            57 Sector L, DHA Phase 6, Lahore, Pakistan
          </p>
        </div>
      </motion.div>
    </footer>
  );
}
