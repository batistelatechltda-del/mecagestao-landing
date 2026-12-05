import React from 'react';
import { Wrench, ArrowUpRight, LogIn } from 'lucide-react';
import { InstagramIcon, WhatsAppIcon } from './BrandIcons';
import { CONTACT, whatsappLink, instagramLink, DEFAULT_WHATSAPP_MESSAGE } from '../config/contact';

const quickLinks = [
  { label: 'Funcionalidades', href: '#features' },
  { label: 'Como funciona', href: '#como-funciona' },
  { label: 'Benefícios', href: '#benefits' },
  { label: 'Quem somos', href: '#quem-somos' },
  { label: 'Perguntas frequentes', href: '#faq' },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-main">
          <div className="footer-brand-column">
            <a href="#inicio" className="brand footer-brand"><span className="brand-mark"><Wrench size={21} strokeWidth={2.4} /></span><span className="brand-name">Meca<span>Gestão</span><small>GESTÃO AUTOMOTIVA</small></span></a>
            <p>Uma proposta de gestão mais simples para conectar os processos que movem sua oficina.</p>
            <a className="footer-cta" href="#demo">Vamos conversar <ArrowUpRight size={16} /></a>
          </div>
          <div className="footer-links-column"><h3>Navegação</h3>{quickLinks.map((link) => <a key={link.href} href={link.href}>{link.label}</a>)}</div>
          <div className="footer-links-column"><h3>Contato</h3>
            <a className="footer-social" href={whatsappLink(DEFAULT_WHATSAPP_MESSAGE)} target="_blank" rel="noopener noreferrer"><WhatsAppIcon size={16} /> {CONTACT.whatsappDisplay}</a>
            <a className="footer-social" href={instagramLink} target="_blank" rel="noopener noreferrer"><InstagramIcon size={15} /> @{CONTACT.instagramHandle}</a>
            <a className="footer-contact-link" href={CONTACT.systemUrl} target="_blank" rel="noopener noreferrer"><LogIn size={15} /> Entrar no sistema</a>
          </div>
        </div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} MecaGestão. Todos os direitos reservados.</span><span>Desenvolvido por <a href={instagramLink} target="_blank" rel="noopener noreferrer">{CONTACT.name} · @{CONTACT.instagramHandle}</a></span></div>
      </div>
    </footer>
  );
}
