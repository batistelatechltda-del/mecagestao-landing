import React, { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Problems from './components/Problems';
import Features from './components/Features';
import DashboardPreview from './components/DashboardPreview';
import HowItWorks from './components/HowItWorks';
import Benefits from './components/Benefits';
import About from './components/About';
import Pricing from './components/Pricing';
import FAQ from './components/FAQ';
import DemoForm from './components/DemoForm';
import Footer from './components/Footer';
import WhatsAppFloat from './components/WhatsAppFloat';

// Revela suavemente os blocos das seções ao rolar a página (respeita "reduzir movimento").
function useRevealOnScroll() {
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const targets = document.querySelectorAll('main section:not(.hero-section) .container > *');
    if (reduce || !('IntersectionObserver' in window)) return undefined;
    targets.forEach((el) => el.classList.add('reveal'));
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

export default function App() {
  useRevealOnScroll();
  return (
    <div className="site-shell">
      <a className="skip-link" href="#main">Pular para o conteúdo</a>
      <Navbar />
      <main id="main">
        <Hero />
        <Problems />
        <Features />
        <DashboardPreview />
        <HowItWorks />
        <Benefits />
        <About />
        <Pricing />
        <FAQ />
        <DemoForm />
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
