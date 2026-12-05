import React from 'react';
import { FileText, Clock3, CircleDollarSign, History } from 'lucide-react';

const problems = [
  { icon: FileText, title: 'Informação espalhada', text: 'Orçamentos no papel, mensagens misturadas e dados difíceis de encontrar quando alguém precisa deles.' },
  { icon: Clock3, title: 'Rotina difícil de acompanhar', text: 'Sem uma visão comum da agenda, fica mais difícil saber o que está em execução e o que vem depois.' },
  { icon: CircleDollarSign, title: 'Pouca visibilidade financeira', text: 'Quando serviços, peças e pagamentos ficam separados, acompanhar entradas e saídas exige esforço extra.' },
  { icon: History, title: 'Histórico que se perde', text: 'O registro das manutenções ajuda a equipe a consultar o que já foi feito em cada veículo.' },
];

export default function Problems() {
  return (
    <section className="problems-section section-dark">
      <div className="container">
        <div className="section-heading section-heading-light">
          <span className="section-kicker">UMA ROTINA MAIS LEVE</span>
          <h2>Oficina movimentada não precisa ser <span>desorganizada.</span></h2>
          <p>Quando cada informação tem seu lugar, fica mais fácil atender, executar os serviços e acompanhar o negócio.</p>
        </div>
        <div className="problem-grid">
          {problems.map(({ icon: Icon, title, text }, index) => (
            <article className="problem-card" key={title}>
              <div className="problem-number">0{index + 1}</div>
              <div className="problem-icon"><Icon size={22} /></div>
              <h3>{title}</h3><p>{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
