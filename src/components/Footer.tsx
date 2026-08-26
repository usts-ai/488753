import React from 'react';
import { motion } from 'framer-motion';
import { footerLinks, socialLinks } from '../data/mockData';

const Footer: React.FC = () => {
  return (
    <footer id="contact" className="relative bg-[#0A0A0A] text-white overflow-hidden">
      <div className="absolute inset-0 opacity-30 pointer-events-none">
        <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-[#C62828]/20 blur-3xl" />
        <div className="absolute -bottom-20 -left-20 w-72 h-72 rounded-full bg-[#0D47A1]/30 blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8">
          <div className="lg:col-span-2">
            <a href="#top" className="inline-flex items-center gap-2 mb-5 group">
              <span className="flex h-9 w-9 items-center justify-center bg-[#C62828] text-white font-bold text-sm">
                AX
              </span>
              <span className="font-[Oswald] text-xl tracking-[0.15em] uppercase">
                Axel<span className="text-[#C62828]">Parts</span>
              </span>
            </a>
            <p className="text-white/60 font-[Outfit] text-sm leading-relaxed max-w-sm mb-6">
              Plateforme e-commerce B2B sous Odoo dédiée à la distribution de pièces détachées
              pour moteurs thermiques. Catalogue connecté, vues éclatées et tarifs temps réel.
            </p>
            <div className="flex flex-wrap gap-3">
              {socialLinks.map((s) => (
                <motion.a
                  key={s.label}
                  href={s.href}
                  whileHover={{ y: -3, scale: 1.05 }}
                  className="px-4 py-2 border border-white/15 text-xs font-[Outfit] tracking-wider uppercase text-white/70 hover:text-white hover:border-[#C62828] hover:bg-[#C62828]/10 transition-colors duration-300"
                >
                  {s.label}
                </motion.a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-[Oswald] text-sm tracking-[0.2em] uppercase text-[#B0B0B0] mb-4">
              Catalogue
            </h4>
            <ul className="space-y-3">
              {footerLinks.catalogue.map((item) => (
                <li key={item}>
                  <a
                    href="#catalogue"
                    className="text-sm text-white/60 hover:text-[#C62828] font-[Outfit] transition-colors duration-300 inline-block hover:translate-x-1"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-[Oswald] text-sm tracking-[0.2em] uppercase text-[#B0B0B0] mb-4">
              Services
            </h4>
            <ul className="space-y-3">
              {footerLinks.services.map((item) => (
                <li key={item}>
                  <a
                    href="#solutions"
                    className="text-sm text-white/60 hover:text-[#C62828] font-[Outfit] transition-colors duration-300 inline-block hover:translate-x-1"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-[Oswald] text-sm tracking-[0.2em] uppercase text-[#B0B0B0] mb-4">
              Légal
            </h4>
            <ul className="space-y-3">
              {footerLinks.legal.map((item) => (
                <li key={item}>
                  <a
                    href="#contact"
                    className="text-sm text-white/60 hover:text-[#C62828] font-[Outfit] transition-colors duration-300 inline-block hover:translate-x-1"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/40 font-[Outfit]">
            © 2026 AxelParts — Démo e-commerce B2B Odoo
          </p>
          <p className="text-xs text-white/40 font-[Outfit]">
            Pièces moteurs thermiques · API · Vues éclatées
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
