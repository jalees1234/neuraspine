import { useState, useEffect } from 'react';
import { useNavigate } from '../lib/router';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Phone } from 'lucide-react';

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/services' },
  { label: 'Why Us', href: '/why-us' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [active, setActive] = useState('home');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 30);

      const currentPath = window.location.pathname;
      if (currentPath === '/services') {
        setActive('services');
        return;
      }
      if (currentPath === '/about') {
        setActive('about');
        return;
      }
      if (currentPath === '/why-us') {
        setActive('why-us');
        return;
      }

      const sections = navLinks.map(l => l.href.replace('/', '').replace('#', ''));
      for (const id of [...sections].reverse()) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 120) {
          setActive(id);
          break;
        }
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (href: string) => {
    const id = href.replace('/', '').replace('#', '');
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleNavClick = (href: string, e?: React.MouseEvent<HTMLElement>) => {
    e?.preventDefault();
    setMobileOpen(false);

    if (href.startsWith('/')) {
      navigate(href);
      return;
    }

    if (window.location.pathname === '/') {
      scrollTo(href);
      return;
    }

    navigate('/');
    window.setTimeout(() => {
      scrollTo(href);
    }, 80);
  };

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md shadow-[0_2px_20px_rgba(0,0,0,0.08)]'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <motion.a
              href="/"
              onClick={e => { e.preventDefault(); navigate('/'); }}
              className="flex-shrink-0"
              whileHover={{ scale: 1.02 }}
              transition={{ type: 'spring', stiffness: 400 }}
            >
              <img
                src="/PHYSIOTHERAPY_&_WELLNESS_2.png"
                alt="NeuraSpine Physiotherapy & Wellness"
                className="h-12 w-auto object-contain"
              />
            </motion.a>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={e => handleNavClick(link.href, e)}
                  className={`relative px-4 py-2 font-inter text-sm font-medium transition-colors duration-300 group ${
                    active === link.href.replace('/', '').replace('#', '')
                      ? 'text-purple'
                      : scrolled
                      ? 'text-brand-text hover:text-purple'
                      : 'text-brand-text hover:text-purple'
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute bottom-0 left-4 right-4 h-0.5 bg-purple rounded-full transition-all duration-300 ${
                      active === link.href.replace('/', '').replace('#', '') ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-0 group-hover:opacity-100 group-hover:scale-x-100'
                    }`}
                  />
                </a>
              ))}
            </nav>

            {/* CTA */}
            <div className="hidden md:flex items-center gap-3">
              <a
                href="tel:+923238719323"
                className="flex items-center gap-2 text-sm font-medium text-brand-muted hover:text-purple transition-colors duration-300"
              >
                <Phone size={15} />
                <span className="font-inter">+92 323 8719323</span>
              </a>
              <motion.button
                onClick={() => navigate('/book')}
                className="btn-primary text-sm px-5 py-2.5"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Book Appointment
              </motion.button>
            </div>

            {/* Mobile hamburger */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden p-2 rounded-lg text-brand-text hover:text-purple transition-colors"
              aria-label="Toggle menu"
            >
              <AnimatePresence mode="wait">
                {mobileOpen ? (
                  <motion.div key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }}>
                    <X size={24} />
                  </motion.div>
                ) : (
                  <motion.div key="menu" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.2 }}>
                    <Menu size={24} />
                  </motion.div>
                )}
              </AnimatePresence>
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-40 md:hidden"
          >
            <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setMobileOpen(false)} />
            <div className="absolute right-0 top-0 bottom-0 w-72 bg-white shadow-2xl flex flex-col">
              <div className="p-6 pt-24 flex flex-col gap-2">
                {navLinks.map((link, i) => (
                  <motion.a
                    key={link.label}
                    href={link.href}
                    onClick={e => handleNavClick(link.href, e)}
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.07 }}
                    className={`px-4 py-3 rounded-xl font-poppins font-medium text-base transition-all duration-300 ${
                      active === link.href.replace('/', '').replace('#', '')
                        ? 'bg-purple text-white'
                        : 'text-brand-text hover:bg-brand-bg hover:text-purple'
                    }`}
                  >
                    {link.label}
                  </motion.a>
                ))}
              </div>
              <div className="mt-auto p-6 border-t border-brand-border">
                <button
                  onClick={() => { setMobileOpen(false); navigate('/book'); }}
                  className="btn-primary w-full text-center"
                >
                  Book Appointment
                </button>
                <a href="tel:+923238719323" className="flex items-center justify-center gap-2 mt-3 text-brand-muted text-sm">
                  <Phone size={14} />
                  +92 323 8719323
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
