import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const Hero: React.FC = () => {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      id="top"
      ref={ref}
      className="relative h-[100svh] min-h-[600px] overflow-hidden bg-black"
    >
      <motion.div style={{ y }} className="absolute inset-0">
        <img
          src="https://images.pexels.com/photos/4489749/pexels-photo-4489749.jpeg?auto=compress&cs=tinysrgb&w=1920"
          alt="Atelier moteurs thermiques"
          className="w-full h-full object-cover scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/75 to-black/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/50" />
      </motion.div>

      <motion.div
        style={{ opacity }}
        className="relative z-10 h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-end pb-16 sm:pb-20 lg:pb-28"
      >
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.7 }}
          className="font-[Oswald] text-[#C62828] tracking-[0.35em] uppercase text-xs sm:text-sm mb-4"
        >
          E-commerce B2B · Odoo
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="font-[Oswald] text-white text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl leading-[0.9] tracking-tight uppercase max-w-4xl"
        >
          Axel
          <span className="text-[#C62828]">Parts</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55, duration: 0.7 }}
          className="mt-5 sm:mt-6 max-w-lg text-white/75 font-[Outfit] text-base sm:text-lg leading-relaxed"
        >
          La plateforme pièces détachées moteurs thermiques : catalogue connecté, vues
          éclatées interactives et tarifs fournisseurs en temps réel.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.75, duration: 0.6 }}
          className="mt-8 flex flex-col sm:flex-row gap-3 sm:gap-4"
        >
          <a
            href="#selecteur"
            className="group relative overflow-hidden bg-[#C62828] text-white font-[Outfit] text-sm sm:text-base px-7 py-3.5 text-center tracking-wide"
          >
            <span className="relative z-10">Lancer le sélecteur moteur</span>
            <span className="absolute inset-0 bg-[#FF6F00] translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
          </a>
          <a
            href="#vues-eclatees"
            className="border border-white/30 text-white font-[Outfit] text-sm sm:text-base px-7 py-3.5 text-center tracking-wide hover:border-[#C62828] hover:bg-white/5 transition-all duration-300"
          >
            Explorer les vues éclatées
          </a>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 1 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden sm:flex flex-col items-center gap-2"
      >
        <span className="text-[10px] tracking-[0.3em] uppercase text-white/40 font-[Outfit]">
          Défiler
        </span>
        <motion.span
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.6 }}
          className="w-px h-8 bg-gradient-to-b from-[#C62828] to-transparent"
        />
      </motion.div>
    </section>
  );
};

export default Hero;
