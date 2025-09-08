import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Facebook, Linkedin, Mail, Phone } from 'lucide-react';
import image1 from '../../dist/assets/image.jpg';

const Acceuil = () => {
  const texts = [
    'Développeur Web Fullstack 🚀',
    'Passionné par le code 💻',
    'Créateur d’expériences numériques ✨',
  ];
  const [currentText, setCurrentText] = useState('');
  const [textIndex, setTextIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);

  useEffect(() => {
    const timeout = setTimeout(() => {
      if (charIndex < texts[textIndex].length) {
        setCurrentText((prev) => prev + texts[textIndex][charIndex]);
        setCharIndex((prev) => prev + 1);
      } else {
        setTimeout(() => {
          setCurrentText('');
          setCharIndex(0);
          setTextIndex((prev) => (prev + 1) % texts.length);
        }, 1500);
      }
    }, 80);
    return () => clearTimeout(timeout);
  }, [charIndex, textIndex]);

  return (
    <div
      className="relative min-h-screen flex flex-col justify-center items-center overflow-hidden bg-gradient-to-b from-white via-gray-50 to-gray-100 px-4 py-8"
      id="home"
    >
      {/* 🌌 Arrière-plan animé */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-[#1E3A8A] via-purple-300 to-pink-300 opacity-30 blur-3xl"
        animate={{ x: [0, 100, -100, 0] }}
        transition={{ repeat: Infinity, duration: 20, ease: 'linear' }}
      />

      <div className="flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-32 w-full max-w-6xl mx-auto relative z-10">
        
        {/* Texte à gauche */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="text-center lg:text-left lg:w-1/2 leading-relaxed"
        >
          <motion.h1
            className="text-4xl sm:text-5xl font-bold text-black mb-6"
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ repeat: Infinity, duration: 4 }}
          >
            RANDRIAMPITEHENANA <span className="text-[#1E3A8A]">NyAndo Fanantenana</span>
          </motion.h1>

          {/* Texte tapé avec curseur animé */}
          <p className="text-xl sm:text-2xl font-mono text-[#1E3A8A] h-10 mb-10">
            {currentText}
            <motion.span
              className="inline-block w-1 bg-[#1E3A8A]"
              animate={{ opacity: [0, 1, 0] }}
              transition={{ repeat: Infinity, duration: 0.8 }}
            />
          </p>

          {/* Icônes réseaux sociaux */}
          <div className="flex justify-center lg:justify-start gap-6 mb-8">
            {[
              { Icon: Facebook, link: 'https://facebook.com', rotate: -5 },
              { Icon: Mail, link: 'mailto:tonemail@example.com', rotate: 5 },
              { Icon: Linkedin, link: 'https://linkedin.com', rotate: -5 },
              { Icon: Phone, link: 'https://wa.me/tonnumero', rotate: 5 },
            ].map(({ Icon, link, rotate }, i) => (
              <motion.a
                key={i}
                href={link}
                whileHover={{ scale: 1.3, rotate }}
                animate={{ y: [0, -4, 0] }}
                transition={{ repeat: Infinity, duration: 3 + i }}
                className="text-black"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Icon size={32} />
              </motion.a>
            ))}
          </div>

          {/* Bouton projet avec effet shine */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="relative bg-[#1E3A8A] text-white px-8 py-3 rounded-full font-medium shadow-lg overflow-hidden group"
          >
            <span className="relative z-10">Voir mes projets</span>
            <span className="absolute inset-0 bg-white/30 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></span>
          </motion.button>
        </motion.div>

        {/* Photo à droite avec effet 3D */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.2, type: 'spring' }}
          className="w-72 h-72 sm:w-[26rem] sm:h-[26rem] flex-shrink-0 relative"
          whileHover={{ scale: 1.05, rotateZ: 2 }}
        >
          <motion.img
            src={image1}
            alt="NyAndo Fanantenana"
            className="w-full h-full rounded-full object-cover shadow-2xl border-4 border-white"
            whileHover={{ rotateY: 10, scale: 1.05 }}
            transition={{ type: 'spring', stiffness: 100 }}
          />
        </motion.div>
      </div>
    </div>
  );
};

export default Acceuil;
