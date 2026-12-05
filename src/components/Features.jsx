import React from 'react';
import { ClipboardList, FileCheck2, CalendarDays, Package, Wallet, CarFront, ArrowUpRight } from 'lucide-react';

const features = [
  { icon: ClipboardList, number: '01', title: 'Ordens de serviço', text: 'Registre o que precisa ser feito, acompanhe o andamento e mantenha os detalhes do serviço acessíveis à equipe.' },
  { icon: FileCheck2, number: '02', title: 'Orçamentos claros', text: 'Organize peças, mão de obra, observações e valores em uma proposta fácil de revisar com o cliente.' },
  { icon: CalendarDays, number: '03', title: 'Agenda da oficina', text: 'Visualize os próximos atendimentos e tenha uma referência comum para organizar o dia de trabalho.' },
  { icon: Package, number: '04', title: 'Estoque e peças', text: 'Mantenha registros de itens, quantidades e movimentações para apoiar compras e evitar esquecimentos.' },
  { icon: Wallet, number: '05', title: 'Controle financeiro', text: 'Centralize lançamentos a pagar e receber e consulte uma visão mais clara das movimentações.' },
  { icon: CarFront, number: '06', title: 'Clientes e veículos', text: 'Vincule cadastros, veículos e histórico de serviços para encontrar informações sem procurar em vários lugares.' },
];

export default function Features() {
  return (
    <section id="features" className="section features-section">
      <div className="container">
        <div className="section-heading">
          <span className="section-kicker">GESTÃO EM UM SÓ LUGAR</span>
          <h2>As peças da gestão se conectam.</h2>
          <p>Uma visão integrada para deixar os processos mais fáceis de acompanhar — do primeiro contato à conclusão do serviço.</p>
        </div>
        <div className="features-grid">
          {features.map(({ icon: Icon, number, title, text }) => (
            <article className="feature-card" key={title}>
              <div className="feature-card-top"><span className="feature-icon"><Icon size={22} strokeWidth={1.8} /></span><span className="feature-number">{number}</span></div>
              <h3>{title}</h3><p>{text}</p>
              <a href="#demo" className="feature-link" aria-label={`Saiba mais sobre ${title}`}>Conhecer melhor <ArrowUpRight size={16} /></a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
