import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { brands, modelsByBrand, years, engines, products } from '../data/mockData';

const EngineSelector: React.FC = () => {
  const [brand, setBrand] = useState('');
  const [model, setModel] = useState('');
  const [year, setYear] = useState('');
  const [engine, setEngine] = useState('');
  const [showResults, setShowResults] = useState(false);

  const models = brand ? modelsByBrand[brand] || [] : [];
  const ready = brand && model && year && engine;

  const handleSearch = () => {
    if (ready) setShowResults(true);
  };

  const reset = () => {
    setBrand('');
    setModel('');
    setYear('');
    setEngine('');
    setShowResults(false);
  };

  const selectClass =
    'w-full bg-[#1a1a1a] border border-white/15 text-white font-[Outfit] text-sm px-4 py-3 appearance-none focus:outline-none focus:border-[#C62828] transition-colors cursor-pointer';

  return (
    <section id="selecteur" className="relative py-20 sm:py-28 bg-black overflow-hidden">
      <div
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage:
            'radial-gradient(circle at 20% 50%, #C62828 0%, transparent 45%), radial-gradient(circle at 80% 20%, #0D47A1 0%, transparent 40%)',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="font-[Oswald] text-[#C62828] tracking-[0.3em] uppercase text-xs mb-3"
          >
            Lot 3 · Sélecteur & API
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-[Oswald] text-white text-3xl sm:text-4xl md:text-5xl uppercase tracking-tight mb-4"
          >
            Trouvez la pièce
            <span className="text-[#B0B0B0]"> exacte</span>
          </motion.h2>
          <p className="text-white/55 font-[Outfit] text-sm sm:text-base">
            Sélectionnez votre motorisation. Prix et stocks fournisseurs mis à jour en
            temps réel via API.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="border border-white/10 bg-white/[0.02] p-5 sm:p-8 lg:p-10"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            <div>
              <label className="block font-[Oswald] text-[10px] tracking-[0.2em] uppercase text-[#B0B0B0] mb-2">
                Marque
              </label>
              <select
                value={brand}
                onChange={(e) => {
                  setBrand(e.target.value);
                  setModel('');
                  setShowResults(false);
                }}
                className={selectClass}
              >
                <option value="">Choisir…</option>
                {brands.map((b) => (
                  <option key={b} value={b}>
                    {b}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block font-[Oswald] text-[10px] tracking-[0.2em] uppercase text-[#B0B0B0] mb-2">
                Modèle
              </label>
              <select
                value={model}
                onChange={(e) => {
                  setModel(e.target.value);
                  setShowResults(false);
                }}
                disabled={!brand}
                className={`${selectClass} disabled:opacity-40`}
              >
                <option value="">Choisir…</option>
                {models.map((m) => (
                  <option key={m} value={m}>
                    {m}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block font-[Oswald] text-[10px] tracking-[0.2em] uppercase text-[#B0B0B0] mb-2">
                Année
              </label>
              <select
                value={year}
                onChange={(e) => {
                  setYear(e.target.value);
                  setShowResults(false);
                }}
                className={selectClass}
              >
                <option value="">Choisir…</option>
                {years.map((y) => (
                  <option key={y} value={y}>
                    {y}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block font-[Oswald] text-[10px] tracking-[0.2em] uppercase text-[#B0B0B0] mb-2">
                Motorisation
              </label>
              <select
                value={engine}
                onChange={(e) => {
                  setEngine(e.target.value);
                  setShowResults(false);
                }}
                className={selectClass}
              >
                <option value="">Choisir…</option>
                {engines.map((eng) => (
                  <option key={eng} value={eng}>
                    {eng}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <button
              type="button"
              onClick={handleSearch}
              disabled={!ready}
              className="flex-1 relative overflow-hidden bg-[#C62828] disabled:opacity-40 disabled:cursor-not-allowed text-white font-[Outfit] py-3.5 tracking-wide group"
            >
              <span className="relative z-10">Consulter prix & disponibilité</span>
              <span className="absolute inset-0 bg-[#FF6F00] translate-y-full group-hover:translate-y-0 group-disabled:translate-y-full transition-transform duration-300" />
            </button>
            <button
              type="button"
              onClick={reset}
              className="sm:w-40 border border-white/20 text-white/70 hover:text-white hover:border-white/40 font-[Outfit] py-3.5 transition-colors"
            >
              Réinitialiser
            </button>
          </div>

          <AnimatePresence>
            {showResults && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden"
              >
                <div className="mt-8 pt-8 border-t border-white/10">
                  <div className="flex flex-wrap items-center gap-3 mb-6">
                    <span className="font-[Oswald] text-white text-lg uppercase tracking-wide">
                      {brand} {model}
                    </span>
                    <span className="text-white/40 text-sm font-[Outfit]">·</span>
                    <span className="text-white/60 text-sm font-[Outfit]">
                      {year} · {engine}
                    </span>
                    <span className="ml-auto text-[10px] font-[Outfit] tracking-wider uppercase px-2 py-1 bg-[#4CAF50]/15 text-[#4CAF50]">
                      API synchronisée
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {products.slice(0, 3).map((p, i) => (
                      <motion.div
                        key={p.id}
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="border border-white/10 bg-black/40 p-4 hover:border-[#C62828]/50 transition-colors group"
                      >
                        <div className="flex justify-between items-start mb-3">
                          <div>
                            <p className="font-[Outfit] text-white text-sm mb-1">{p.name}</p>
                            <p className="text-[10px] text-white/40 font-[Outfit]">{p.ref}</p>
                          </div>
                          <span
                            className={`text-[10px] font-[Outfit] px-1.5 py-0.5 ${
                              p.stock === 'En stock'
                                ? 'text-[#4CAF50] bg-[#4CAF50]/15'
                                : 'text-[#FF6F00] bg-[#FF6F00]/15'
                            }`}
                          >
                            {p.delay}
                          </span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="font-[Oswald] text-[#C62828] text-xl">{p.price}</span>
                          <button
                            type="button"
                            className="text-xs font-[Outfit] text-white/60 group-hover:text-white border-b border-transparent group-hover:border-[#C62828] transition-all"
                          >
                            Ajouter
                          </button>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default EngineSelector;
