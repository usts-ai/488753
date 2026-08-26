import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { stats, solutions } from '../data/mockData';

const AnimatedStat: React.FC<{ value: string; label: string; delay: number }> = ({
  value,
  label,
  delay,
}) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [shown, setShown] = useState(false);

  useEffect(() => {
    if (inView) {
      const t = setTimeout(() => setShown(true), delay * 1000);
      return () => clearTimeout(t);
    }
  }, [inView, delay]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={shown ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5 }}
      className="text-center sm:text-left"
    >
      <p className="font-[Oswald] text-4xl sm:text-5xl text-white tracking-tight mb-1">
        {value}
      </p>
      <p className="font-[Outfit] text-xs sm:text-sm text-white/50 tracking-wide">{label}</p>
    </motion.div>
  );
};

const Solutions: React.FC = () => {
  const [active, setActive] = useState(0);

  return (
    <section id="solutions" className="relative py-20 sm:py-28 bg-[#111111] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 sm:gap-6 mb-20 sm:mb-24 pb-12 border-b border-white/10">
          {stats.map((s, i) => (
            <AnimatedStat key={s.label} value={s.value} label={s.label} delay={i * 0.12} />
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="font-[Oswald] text-[#C62828] tracking-[0.3em] uppercase text-xs mb-3"
            >
              Quatre lots · Un flux
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-[Oswald] text-white text-3xl sm:text-4xl md:text-5xl uppercase tracking-tight mb-6"
            >
              {"De l'import"}
              <br />
              <span className="text-[#B0B0B0]">au panier</span>
            </motion.h2>
            <p className="text-white/55 font-[Outfit] text-sm sm:text-base leading-relaxed mb-8 max-w-md">
              Import catalogues, redesign UX Odoo, sélecteur moteur API et acquisition
              digitale — une chaîne B2B fluide pour les pièces moteurs thermiques.
            </p>

            <div className="relative aspect-[4/3] overflow-hidden border border-white/10">
              <AnimateImage active={active} />
            </div>
          </div>

          <div className="space-y-3">
            {solutions.map((sol, i) => (
              <motion.button
                key={sol.num}
                type="button"
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                onClick={() => setActive(i)}
                onMouseEnter={() => setActive(i)}
                className={`w-full text-left p-5 sm:p-6 border transition-all duration-300 ${
                  active === i
                    ? 'border-[#C62828] bg-[#C62828]/10'
                    : 'border-white/10 bg-transparent hover:border-white/25'
                }`}
              >
                <div className="flex gap-4 sm:gap-5 items-start">
                  <span
                    className={`font-[Oswald] text-2xl sm:text-3xl transition-colors ${
                      active === i ? 'text-[#C62828]' : 'text-white/25'
                    }`}
                  >
                    {sol.num}
                  </span>
                  <div>
                    <h3 className="font-[Oswald] text-white text-lg sm:text-xl uppercase tracking-wide mb-1">
                      {sol.title}
                    </h3>
                    <p className="font-[Outfit] text-sm text-white/50 leading-relaxed">
                      {sol.desc}
                    </p>
                  </div>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const solutionImages = [
  'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=900&q=80',
  'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=900&q=80',
  'https://images.pexels.com/photos/3807517/pexels-photo-3807517.jpeg?auto=compress&cs=tinysrgb&w=900',
  'https://images.pexels.com/photos/3806288/pexels-photo-3806288.jpeg?auto=compress&cs=tinysrgb&w=900',
];

const AnimateImage: React.FC<{ active: number }> = ({ active }) => {
  return (
    <>
      {solutionImages.map((src, i) => (
        <motion.img
          key={src}
          src={src}
          alt=""
          initial={false}
          animate={{
            opacity: active === i ? 1 : 0,
            scale: active === i ? 1 : 1.08,
          }}
          transition={{ duration: 0.6 }}
          className="absolute inset-0 w-full h-full object-cover"
        />
      ))}
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent pointer-events-none" />
    </>
  );
};

export default Solutions;
