export const navLinks = [
  { label: 'Catalogue', href: '#catalogue' },
  { label: 'Vues éclatées', href: '#vues-eclatees' },
  { label: 'Sélecteur', href: '#selecteur' },
  { label: 'Solutions', href: '#solutions' },
  { label: 'Contact', href: '#contact' },
];

export const brands = ['Renault', 'Peugeot', 'Citroën', 'Volkswagen', 'Ford', 'Mercedes'];

export const modelsByBrand: Record<string, string[]> = {
  Renault: ['Clio IV', 'Mégane III', 'Kangoo II', 'Master III'],
  Peugeot: ['208', '308', 'Partner', 'Boxer'],
  'Citroën': ['C3', 'C4', 'Berlingo', 'Jumper'],
  Volkswagen: ['Golf VII', 'Polo', 'Caddy', 'Transporter'],
  Ford: ['Fiesta', 'Focus', 'Transit', 'Ranger'],
  Mercedes: ['Classe A', 'Sprinter', 'Vito', 'Actros'],
};

export const years = ['2018', '2019', '2020', '2021', '2022', '2023', '2024'];

export const engines = [
  '1.5 dCi 110ch',
  '1.6 HDi 115ch',
  '2.0 TDI 150ch',
  '1.2 PureTech 130ch',
  '2.3 TDCi 125ch',
];

export const hotspots = [
  { id: 1, x: 28, y: 32, name: 'Culasse', ref: 'CUL-4521', price: '428,00 €', stock: 'En stock' },
  { id: 2, x: 52, y: 28, name: 'Injecteur', ref: 'INJ-8890', price: '89,50 €', stock: 'En stock' },
  { id: 3, x: 68, y: 45, name: 'Turbo', ref: 'TRB-2201', price: '312,00 €', stock: '48h' },
  { id: 4, x: 40, y: 58, name: 'Pompe à huile', ref: 'POM-1145', price: '67,90 €', stock: 'En stock' },
  { id: 5, x: 58, y: 72, name: 'Courroie distribution', ref: 'COR-3302', price: '45,00 €', stock: 'En stock' },
  { id: 6, x: 22, y: 55, name: 'Joint de culasse', ref: 'JNT-9012', price: '28,40 €', stock: 'En stock' },
];

export const products = [
  {
    id: 1,
    name: 'Kit distribution complet',
    ref: 'KIT-DIST-440',
    price: '156,00 €',
    stock: 'En stock',
    delay: '24h',
    image: 'https://images.unsplash.com/photo-1487754180451-c456f719a1fc?w=600&q=80',
  },
  {
    id: 2,
    name: 'Turbo reconditionné',
    ref: 'TRB-REC-882',
    price: '289,00 €',
    stock: 'En stock',
    delay: '24h',
    image: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=600&q=80',
  },
  {
    id: 3,
    name: 'Injecteur common rail',
    ref: 'INJ-CR-1550',
    price: '94,50 €',
    stock: 'Sur commande',
    delay: '72h',
    image: 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=600&q=80',
  },
  {
    id: 4,
    name: 'Pompe haute pression',
    ref: 'PHP-220-X',
    price: '412,00 €',
    stock: 'En stock',
    delay: '48h',
    image: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=600&q=80',
  },
  {
    id: 5,
    name: 'Filtre à huile premium',
    ref: 'FIL-HUI-90',
    price: '12,80 €',
    stock: 'En stock',
    delay: '24h',
    image: 'https://images.unsplash.com/photo-1625047509248-ec889cbff17f?w=600&q=80',
  },
  {
    id: 6,
    name: 'Embrayage kit 3 pièces',
    ref: 'EMB-KIT-77',
    price: '198,00 €',
    stock: 'En stock',
    delay: '24h',
    image: 'https://images.unsplash.com/photo-1606577924006-27d39b132ae2?w=600&q=80',
  },
];

export const solutions = [
  {
    title: 'Import catalogue',
    desc: 'Scripts CSV/Excel réutilisables pour synchroniser vos fournisseurs en quelques minutes.',
    num: '01',
  },
  {
    title: 'Vues éclatées',
    desc: 'Schémas interactifs cliquables pour identifier et commander la bonne pièce instantanément.',
    num: '02',
  },
  {
    title: 'Sélecteur moteur',
    desc: 'Algorithme priorisant prix et délai, connecté aux APIs fournisseurs en temps réel.',
    num: '03',
  },
  {
    title: 'Marketing digital',
    desc: 'SEO technique et campagnes ciblées pour accélérer vos acquisitions B2B.',
    num: '04',
  },
];

export const stats = [
  { value: '48k+', label: 'Références actives' },
  { value: '120+', label: 'Fournisseurs reliés' },
  { value: '98%', label: 'Disponibilité API' },
  { value: '24h', label: 'Expédition moyenne' },
];

export const socialLinks = [
  { label: 'LinkedIn', href: '#' },
  { label: 'YouTube', href: '#' },
  { label: 'X', href: '#' },
  { label: 'Facebook', href: '#' },
];

export const footerLinks = {
  catalogue: ['Moteurs diesel', 'Moteurs essence', 'Kits distribution', 'Turbo & injection'],
  services: ['Compte pro', 'API tarifaire', 'Import CSV', 'Support technique'],
  legal: ['Mentions légales', 'CGV', 'Confidentialité', 'Cookies'],
};
