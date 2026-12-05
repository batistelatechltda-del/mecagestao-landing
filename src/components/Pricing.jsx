import React from 'react';
import { Check, ArrowRight } from 'lucide-react';

const options = [
  { name: 'Essencial', tag: 'Para começar', description: 'Para oficinas que querem organizar os principais registros.', points: ['Clientes e veículos', 'Orçamentos e ordens de serviço', 'Visão centralizada da rotina'] },
  { name: 'Profissional', tag: 'Para evoluir', description: 'Para equipes que precisam conectar mais etapas da operação.', points: ['Tudo do Essencial', 'Agenda e estoque', 'Visão de movimentações financeiras'], featured: true },
  { name: 'Sob medida', tag: 'Para sua operação', description: 'Para avaliar necessidades específicas da sua oficina.', points: ['Mapeamento dos processos', 'Conversa sobre integrações necessárias', 'Escopo e proposta personalizados'] },
];

export default function Pricing() {
  return (
    <section id="planos" className="section pricing-section">
      <div className="container">
        <div className="section-heading">
          <span className="section-kicker">SEM SURPRESAS</span>
          <h2>Vamos encontrar o formato certo para a sua oficina.</h2>
          <p>As condições comerciais e a disponibilidade de cada recurso são apresentadas na conversa de demonstração — sem preços ou integrações inventados nesta página.</p>
        </div>
        <div className="plans-grid">
          {options.map((plan) => (
            <article key={plan.name} className={`plan-card ${plan.featured ? 'plan-card-featured' : ''}`}>
              {plan.featured && <div className="plan-ribbon">PONTO DE PARTIDA</div>}
              <span className="plan-tag">{plan.tag}</span><h3>{plan.name}</h3><p className="plan-description">{plan.description}</p>
              <div className="plan-price">Proposta <small>personalizada</small></div>
              <ul>{plan.points.map((point) => <li key={point}><Check size={16} />{point}</li>)}</ul>
              <a href="#demo" className={`button ${plan.featured ? 'button-primary' : 'button-outline'} plan-button`}>Conversar sobre este formato <ArrowRight size={16} /></a>
            </article>
          ))}
        </div>
        <p className="pricing-note">Os planos acima são uma estrutura inicial de apresentação. O escopo final deve ser confirmado antes da contratação.</p>
      </div>
    </section>
  );
}
