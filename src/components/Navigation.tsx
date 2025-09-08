import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu } from 'lucide-react';
import LoginModal from './LoginModal';
import MobileMenu from './MobileMenu';

const navItems = [
  { title: 'Accueil', href: '#home' },
  { title: 'Apropos', href: '#apropos' },
  { title: 'Projets', href: '#projet' },
];

const Navigation = () => {
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // 🎯 Détection du scroll pour changer le style
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={`fixed w-full z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-white/80 backdrop-blur-md shadow-lg py-2'
            : 'bg-transparent py-4'
        }`}
      >
        <div className="max-w-screen-lg mx-auto px-4">
          <div className="flex items-center justify-between h-14 md:h-16">
            {/* Logo animé */}
            <motion.div
              whileHover={{ scale: 1.15, rotate: -3 }}
              transition={{ type: 'spring', stiffness: 300 }}
              className="cursor-pointer"
            >
              <p className="text-2xl font-extrabold text-[#1E3A8A] tracking-wider drop-shadow">
                Ny Ando
              </p>
            </motion.div>

            {/* Navigation desktop */}
            <div className="hidden md:flex items-center space-x-8">
              {navItems.map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: 0.2 + index * 0.1,
                    duration: 0.4,
                    ease: 'easeOut',
                  }}
                  className="relative group"
                >
                  <a
                    href={item.href}
                    className="text-[#111827] font-medium text-[15px] transition duration-300 group-hover:text-[#1E3A8A]"
                  >
                    {item.title}
                    {/* Soulignement animé */}
                    <span className="block h-0.5 bg-[#1E3A8A] scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300"></span>
                  </a>
                </motion.div>
              ))}

              {/* Bouton CV magnétique */}
              <motion.button
                whileHover={{
                  scale: 1.08,
                  boxShadow: '0px 0px 12px rgba(30, 58, 138, 0.7)', // Navy glow
                }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsLoginOpen(true)}
                className="relative px-6 py-2 rounded-md bg-[#1E3A8A] text-white font-semibold text-sm shadow-lg overflow-hidden group"
              >
                <span className="relative z-10">CV</span>
                <span className="absolute inset-0 bg-gradient-to-r from-[#1E3A8A] to-[#111827] opacity-0 group-hover:opacity-100 transition duration-500"></span>
              </motion.button>
            </div>

            {/* Bouton menu mobile */}
            <motion.button
              whileTap={{ scale: 0.85, rotate: 10 }}
              onClick={() => setIsMobileMenuOpen(true)}
              className="md:hidden p-2 text-[#1F2937] hover:text-[#1E3A8A] transition"
            >
              <Menu size={28} />
            </motion.button>
          </div>
        </div>
      </motion.nav>

      {/* Modals */}
      <AnimatePresence>
        {isLoginOpen && (
          <LoginModal isOpen={isLoginOpen} onClose={() => setIsLoginOpen(false)} />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <MobileMenu
            isOpen={isMobileMenuOpen}
            onClose={() => setIsMobileMenuOpen(false)}
            navItems={navItems}
            onLoginClick={() => setIsLoginOpen(true)}
          />
        )}
      </AnimatePresence>
    </>
  );
};

export default Navigation;
