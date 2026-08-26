import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { hotspots } from '../data/mockData';

const ExplodedView: React.FC = () => {
  const [active, setActive] = useState<number | null>(1);

  const current = hotspots.find((h) => h.id === active);

  return (
    <section id="vues-eclatees" className="relative py-20 sm:py-28 bg-[#111111] overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#C62828]/50 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12 sm:mb-16">
          <div>
            <motion.p
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="font-[Oswald] text-[#C62828] tracking-[0.3em] uppercase text-xs mb-3"
            >
              Lot 2 · Interactivité
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="font-[Oswald] text-white text-3xl sm:text-4xl md:text-5xl uppercase tracking-tight"
            >
              Vues éclatées
              <br />
              <span className="text-[#B0B0B0]">cliquables</span>
            </motion.h2>
          </div>
          <p className="text-white/55 font-[Outfit] text-sm sm:text-base max-w-md leading-relaxed">
            Identifiez chaque composant sur le schéma moteur, consultez la référence et
            ajoutez-la au panier en un geste.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-10 items-start">
          <div className="lg:col-span-3 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="relative aspect-[4/3] overflow-hidden bg-[#1a1a1a] border border-white/10"
            >
              <img
                src="https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=1200&q=80"
                alt="Moteur thermique vue détaillée"
                className="w-full h-full object-cover opacity-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent pointer-events-none" />

              {hotspots.map((h, i) => (
                <motion.button
                  key={h.id}
                  type="button"
                  initial={{ scale: 0, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + i * 0.08, type: 'spring', stiffness: 260 }}
                  onClick={() => setActive(h.id)}
                  style={{ left: `${h.x}%`, top: `${h.y}%` }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 group z-10"
                  aria-label={h.name}
                >
                  <span
                    className={`block w-4 h-4 sm:w-5 sm:h-5 rounded-full border-2 transition-all duration-300 ${
                      active === h.id
                        ? 'bg-[#C62828] border-white scale-125'
                        : 'bg-white/90 border-[#C62828] group-hover:scale-110'
                    }`}
                  />
                  <span
                    className={`absolute inset-0 rounded-full ${
                      active === h.id ? 'animate-ping bg-[#C62828]/40' : ''
                    }`}
                  />
                  <span className="absolute left-6 top-1/2 -translate-y-1/2 whitespace-nowrap bg-black/90 text-white text-[10px] sm:text-xs font-[Outfit] px-2 py-1 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none border border-white/10">
                    {h.name}
                  </span>
                </motion.button>
              ))}
            </motion.div>
          </div>

          <div className="lg:col-span-2">
            <AnimatePresence mode="wait">
              {current ? (
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -16 }}
                  transition={{ duration: 0.35 }}
                  className="border border-white/10 bg-white/[0.03] p-6 sm:p-8"
                >
                  <p className="font-[Oswald] text-[#B0B0B0] text-xs tracking-[0.25em] uppercase mb-2">
                    Réf. {current.ref}
                  </p>
                  <h3 className="font-[Oswald] text-white text-2xl sm:text-3xl uppercase mb-4">
                    {current.name}
                  </h3>
                  <div className="flex items-baseline gap-3 mb-6">
                    <span className="font-[Oswald] text-[#C62828] text-3xl">{current.price}</span>
                    <span
                      className={`text-xs font-[Outfit] px-2 py-1 ${
                        current.stock === 'En stock'
                          ? 'bg-[#4CAF50]/20 text-[#4CAF50]'
                          : 'bg-[#FF6F00]/20 text-[#FF6F00]'
                      }`}
                    >
                      {current.stock}
                    </span>
                  </div>
                  <p className="text-white/50 font-[Outfit] text-sm leading-relaxed mb-8">
                    Pièce compatible moteurs thermiques. Disponibilité synchronisée via API
                    fournisseurs. Priorité livraison express disponible.
                  </p>
                  <button
                    type="button"
                    className="w-full group relative overflow-hidden bg-[#C62828] text-white font-[Outfit] py-3.5 tracking-wide"
                  >
                    <span className="relative z-10">Ajouter au panier</span>
                    <span className="absolute inset-0 bg-[#FF6F00] translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-300" />
                  </button>
                </motion.div>
              ) : (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="border border-dashed border-white/20 p-8 text-center text-white/40 font-[Outfit] text-sm"
                >
                  Sélectionnez un point sur le schéma
                </motion.div>
              )}
            </AnimatePresence>

            <div className="mt-6 grid grid-cols-2 gap-2">
              {hotspots.map((h) => (
                <button
                  key={h.id}
                  type="button"
                  onClick={() => setActive(h.id)}
                  className={`text-left px-3 py-2.5 text-xs font-[Outfit] border transition-all duration-300 ${
                    active === h.id
                      ? 'border-[#C62828] bg-[#C62828]/15 text-white'
                      : 'border-white/10 text-white/50 hover:border-white/30 hover:text-white'
                  }`}
                >
                  {h.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExplodedView;
