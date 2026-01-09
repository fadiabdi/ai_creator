import React from 'react';
import { Hero } from './components/Hero';
import { PainSection } from './components/PainSection';
import { SolutionBridge } from './components/SolutionBridge';
import { ValueStack } from './components/ValueStack';
import { PriceComparison } from './components/PriceComparison';
import { Testimonials } from './components/Testimonials';
import { Guarantee } from './components/Guarantee';
import { FAQ } from './components/FAQ';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { StickyCTA } from './components/StickyCTA';
import { BioSection } from './components/BioSection';
import { PriceProvider } from './components/PriceContext';

export default function App() {
  return (
    <PriceProvider>
      <div className="min-h-screen bg-black text-white selection:bg-brand selection:text-white overflow-x-hidden font-cairo">
        <Header />
        <main>
          <Hero />
          <PainSection />
          <SolutionBridge />
          <ValueStack />
          <BioSection />
          <Testimonials />
          <PriceComparison />
          <Guarantee />
          <FAQ />
        </main>
        <Footer />
        <StickyCTA />
      </div>
    </PriceProvider>
  );
}