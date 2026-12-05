import React, { useEffect, useState } from 'react';
import { Wrench, Menu, X, ArrowUpRight, LogIn } from 'lucide-react';
import { CONTACT } from '../config/contact';

const links = [
  { label: 'Funcionalidades', href: '#features' },
  { label: 'Como funciona', href: '#como-funciona' },
  { label: 'Benefícios', href: '#benefits' },
  { label: 'Quem somos', href: '#quem-somos' },
  { label: 'Dúvidas', href: '#faq' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`site-header ${scrolled ? 'site-header-scrolled' : ''}`}>
      <nav className="nav-wrap container" aria-label="Navegação principal">
        <a href="#inicio" className="brand" aria-label="MecaGestão, página inicial" onClick={() => setIsOpen(false)}>
          <span className="brand-mark"><Wrench size={21} strokeWidth={2.4} /></span>
          <span className="brand-name">Meca<span>Gestão</span><small>GESTÃO AUTOMOTIVA</small></span>
        </a>

        <div className={`nav-links ${isOpen ? 'nav-links-open' : ''}`}>
          {links.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setIsOpen(false)}>{link.label}</a>
          ))}
          <a className="nav-login" href={CONTACT.systemUrl} target="_blank" rel="noopener noreferrer" onClick={() => setIsOpen(false)}>
            <LogIn size={15} /> Entrar no sistema
          </a>
          <a className="button button-primary nav-cta" href="#demo" onClick={() => setIsOpen(false)}>
            Solicitar demonstração <ArrowUpRight size={16} />
          </a>
        </div>

        <button
          type="button"
          className="mobile-menu-button"
          aria-label={isOpen ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={isOpen}
          onClick={() => setIsOpen((value) => !value)}
        >
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>
    </header>
  );
}
