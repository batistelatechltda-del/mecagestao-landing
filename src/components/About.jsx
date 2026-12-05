import React from 'react';
import { CodeXml, Wrench, GraduationCap, BadgeCheck, ArrowUpRight } from 'lucide-react';
import { InstagramIcon, WhatsAppIcon } from './BrandIcons';
import { CONTACT, whatsappLink, instagramLink, DEFAULT_WHATSAPP_MESSAGE } from '../config/contact';

const pillars = [
  { icon: CodeXml, title: 'Sistemas', text: 'Gestão, PDV e ERP sob medida, pensados para a rotina de cada negócio.' },
  { icon: Wrench, title: 'Suporte técnico', text: 'Manutenção e reparo para que o trabalho não pare.' },
  { icon: GraduationCap, title: 'Ensino', text: 'Programação, banco de dados e redes explicados de forma simples.' },
];

const skills = ['Java', 'Python', 'Banco de dados', 'Backend web', 'Infraestrutura e redes'];

export default function About() {
  return (
    <section id="quem-somos" className="section about-section">
      <div className="container about-layout">
        <div className="about-profile">
          <div className="about-photo-wrap">
            <span className="about-photo-ring" aria-hidden="true" />
            <img className="about-photo" src="/filipe.jpg" alt="Filipe, desenvolvedor do MecaGestão" width="444" height="445" loading="lazy" />
            <span className="about-badge"><BadgeCheck size={16} /> Desenvolvedor do MecaGestão</span>
          </div>
          <div className="about-card">
            <strong>{CONTACT.name}</strong>
            <span>{CONTACT.role}</span>
            <div className="about-skills">{skills.map((skill) => <span key={skill}>{skill}</span>)}</div>
          </div>
        </div>

        <div className="about-copy">
          <span className="section-kicker">QUEM SOMOS</span>
          <h2>Quem está por trás do MecaGestão</h2>
          <p className="about-lead">
            Sou Filipe, desenvolvedor de soluções digitais e técnico de suporte. Crio sistemas sob medida para negócios,
            faço manutenção e reparo e dou aulas de programação, banco de dados e redes.
          </p>
          <p>
            Cada projeto parte de um problema real do cliente e termina em uma ferramenta simples de usar. O MecaGestão nasceu
            assim: ordens de serviço, orçamentos, clientes e financeiro em um só lugar, para a oficina acompanhar a operação e
            saber o que precisa de atenção. Aqui você fala direto com quem desenvolve o sistema.
          </p>

          <div className="about-pillars">
            {pillars.map(({ icon: Icon, title, text }) => (
              <article key={title} className="about-pillar">
                <span className="about-pillar-icon"><Icon size={19} /></span>
                <div><h3>{title}</h3><p>{text}</p></div>
              </article>
            ))}
          </div>

          <div className="about-actions">
            <a className="button button-whatsapp button-large" href={whatsappLink(DEFAULT_WHATSAPP_MESSAGE)} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon size={19} /> Chamar no WhatsApp
            </a>
            <a className="button button-outline button-large" href={instagramLink} target="_blank" rel="noopener noreferrer">
              <InstagramIcon size={18} /> @{CONTACT.instagramHandle} <ArrowUpRight size={15} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
