import React from 'react';
import { Zap, BarChart3, ShieldCheck, HeartHandshake } from 'lucide-react';

const benefits = [
  { icon: Zap, title: 'Menos retrabalho administrativo', text: 'Evite registrar as mesmas informações em vários lugares e torne os dados mais fáceis de localizar.' },
  { icon: BarChart3, title: 'Mais visibilidade da operação', text: 'Acompanhe serviços, agenda e registros em uma visão comum para apoiar decisões do dia a dia.' },
  { icon: ShieldCheck, title: 'Processos mais consistentes', text: 'Crie um padrão de registro para orçamentos, ordens e histórico de veículos.' },
  { icon: HeartHandshake, title: 'Uma experiência mais profissional', text: 'Organize as informações para explicar o serviço com clareza e atender cada cliente com mais contexto.' },
];

export default function Benefits() {
  return (
    <section id="benefits" className="section benefits-section">
      <div className="container benefits-layout">
        <div className="benefits-intro">
          <span className="section-kicker">POR TRÁS DE CADA SERVIÇO</span>
          <h2>Mais clareza para a equipe. Mais tranquilidade para gerir.</h2>
          <p>O MecaGestão propõe uma forma prática de conectar as tarefas que já fazem parte da rotina de uma oficina.</p>
          <a className="button button-outline" href="#demo">Converse sobre sua rotina <span>↗</span></a>
        </div>
        <div className="benefits-list">
          {benefits.map(({ icon: Icon, title, text }, index) => (
            <article className="benefit-row" key={title}><span className="benefit-icon"><Icon size={21} /></span><div><div className="benefit-row-title"><h3>{title}</h3><span>0{index + 1}</span></div><p>{text}</p></div></article>
          ))}
        </div>
      </div>
    </section>
  );
}
