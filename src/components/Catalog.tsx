import React from 'react';
import { motion } from 'framer-motion';
import { products } from '../data/mockData';

const Catalog: React.FC = () => {
  return (
    <section id="catalogue" className="relative py-20 sm:py-28 bg-[#0d0d0d]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
          <div>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="font-[Oswald] text-[#C62828] tracking-[0.3em] uppercase text-xs mb-3"
            >
              Catalogue pro
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-[Oswald] text-white text-3xl sm:text-4xl md:text-5xl uppercase tracking-tight"
            >
              Références
              <span className="text-[#B0B0B0]"> phares</span>
            </motion.h2>
          </div>
          <a
            href="#selecteur"
            className="text-sm font-[Outfit] text-white/60 hover:text-[#C62828] transition-colors self-start sm:self-auto"
          >
            Voir tout le catalogue →
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {products.map((p, i) => (
            <motion.article
              key={p.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: i * 0.06, duration: 0.5 }}
              className="group relative overflow-hidden border border-white/10 bg-[#151515] hover:border-[#C62828]/40 transition-colors duration-500"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <img
                  src={p.image}
                  alt={p.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#151515] via-transparent to-transparent" />
                <span
                  className={`absolute top-3 right-3 text-[10px] font-[Outfit] px-2 py-1 ${
                    p.stock === 'En stock'
                      ? 'bg-[#4CAF50] text-white'
                      : 'bg-[#FF6F00] text-white'
                  }`}
                >
                  {p.stock}
                </span>
              </div>
              <div className="p-5">
                <p className="text-[10px] font-[Outfit] text-white/40 tracking-wider uppercase mb-1">
                  {p.ref} · Exp. {p.delay}
                </p>
                <h3 className="font-[Oswald] text-white text-xl uppercase tracking-wide mb-3 group-hover:text-[#C62828] transition-colors">
                  {p.name}
                </h3>
                <div className="flex items-center justify-between">
                  <span className="font-[Oswald] text-2xl text-white">{p.price}</span>
                  <button
                    type="button"
                    className="relative overflow-hidden bg-white/5 border border-white/15 text-white text-xs font-[Outfit] px-4 py-2 group/btn hover:border-[#C62828]"
                  >
                    <span className="relative z-10">Ajouter</span>
                    <span className="absolute inset-0 bg-[#C62828] translate-y-full group-hover/btn:translate-y-0 transition-transform duration-300" />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Catalog;
