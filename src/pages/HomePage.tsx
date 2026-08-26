import React from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import ExplodedView from '../components/ExplodedView';
import EngineSelector from '../components/EngineSelector';
import Catalog from '../components/Catalog';
import Solutions from '../components/Solutions';
import Footer from '../components/Footer';

const HomePage: React.FC = () => {
  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      <Header />
      <main>
        <Hero />
        <Solutions />
        <ExplodedView />
        <EngineSelector />
        <Catalog />
      </main>
      <Footer />
    </div>
  );
};

export default HomePage;
