import React from 'react';
import { UserRound, ClipboardCheck, Gauge } from 'lucide-react';

const steps = [
  { icon: UserRound, step: '01', title: 'Cadastre o cliente e o veículo', text: 'Reúna os dados essenciais para criar um histórico organizado desde o primeiro atendimento.' },
  { icon: ClipboardCheck, step: '02', title: 'Registre orçamento e serviço', text: 'Descreva o que será feito, organize peças e mão de obra e acompanhe o status da ordem.' },
  { icon: Gauge, step: '03', title: 'Acompanhe a operação', text: 'Consulte a agenda, os serviços em andamento e os registros financeiros para orientar a rotina.' },
];

export default function HowItWorks() {
  return (
    <section id="como-funciona" className="section how-section">
      <div className="container">
        <div className="section-heading">
          <span className="section-kicker">SIMPLES DE ENTENDER</span>
          <h2>Do atendimento à entrega, com etapas mais claras.</h2>
          <p>Uma rotina organizada começa com registros consistentes e uma equipe que sabe onde encontrar as informações.</p>
        </div>
        <div className="steps-grid">
          {steps.map(({ icon: Icon, step, title, text }, index) => (
            <article className="step-card" key={step}>
              <div className="step-top"><span className="step-number">{step}</span><span className="step-icon"><Icon size={22} /></span></div>
              <h3>{title}</h3><p>{text}</p>
              {index < steps.length - 1 && <div className="step-connector" aria-hidden="true">⟶</div>}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
