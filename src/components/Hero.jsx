import React from 'react';
import { ArrowRight, Check, ShieldCheck, Clock3, CirclePlay, Wrench } from 'lucide-react';

const quickBenefits = ['Ordens de serviço organizadas', 'Orçamentos e histórico no mesmo lugar', 'Visão clara da rotina da oficina'];

export default function Hero() {
  return (
    <section id="inicio" className="hero-section">
      <div className="hero-grid-bg" aria-hidden="true" />
      <div className="container hero-layout">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-dot" /> Gestão inteligente para oficinas mecânicas</div>
          <h1>Menos correria no balcão. <span>Mais controle em cada serviço.</span></h1>
          <p className="hero-lead">Organize a rotina da oficina em um só lugar: clientes, veículos, orçamentos, ordens de serviço e financeiro — com uma experiência simples para a equipe usar no dia a dia.</p>
          <div className="hero-actions">
            <a className="button button-primary button-large" href="#demo">Quero conhecer o sistema <ArrowRight size={18} /></a>
            <a className="button button-quiet button-large" href="#visao-geral"><span className="play-icon"><CirclePlay size={19} /></span> Ver prévia do painel</a>
          </div>
          <ul className="hero-checks">
            {quickBenefits.map((benefit) => <li key={benefit}><span><Check size={14} /></span>{benefit}</li>)}
          </ul>
          <div className="hero-note"><ShieldCheck size={17} /> <span>Conheça a proposta antes de decidir. Sem promessas de resultados irreais.</span></div>
        </div>

        <div className="hero-visual" aria-label="Prévia ilustrativa do painel MecaGestão">
          <div className="visual-glow visual-glow-one" />
          <div className="visual-glow visual-glow-two" />
          <div className="hero-window">
            <div className="window-topbar">
              <div className="window-dots"><i /><i /><i /></div>
              <div className="window-title"><Wrench size={13} /> MecaGestão <span>/ Painel geral</span></div>
              <div className="window-avatar">MG</div>
            </div>
            <div className="dashboard-body">
              <aside className="mini-sidebar" aria-hidden="true">
                <div className="mini-logo"><Wrench size={17} /></div>
                <span className="mini-nav-item active"><span className="mini-side-icon">▦</span></span>
                <span className="mini-nav-item"><span className="mini-side-icon">▤</span></span>
                <span className="mini-nav-item"><span className="mini-side-icon">♧</span></span>
                <span className="mini-nav-item"><span className="mini-side-icon">◷</span></span>
                <span className="mini-nav-item"><span className="mini-side-icon">⌁</span></span>
              </aside>
              <div className="mini-main">
                <div className="mini-heading"><div><small>PAINEL DEMONSTRATIVO</small><h3>Resumo da oficina</h3></div><span className="mini-period">Este mês⌄</span></div>
                <div className="stat-grid">
                  <div className="stat-card"><span className="stat-label">OS em andamento</span><strong>08</strong><span className="stat-foot"><span className="status-dot blue" /> Acompanhe o fluxo</span><div className="stat-symbol blue-symbol">▤</div></div>
                  <div className="stat-card"><span className="stat-label">Orçamentos abertos</span><strong>12</strong><span className="stat-foot"><span className="status-dot amber" /> Aguardando retorno</span><div className="stat-symbol amber-symbol">＄</div></div>
                  <div className="stat-card"><span className="stat-label">Entregas previstas</span><strong>04</strong><span className="stat-foot"><span className="status-dot green" /> Agenda do dia</span><div className="stat-symbol green-symbol">✓</div></div>
                </div>
                <div className="mini-content-grid">
                  <div className="mini-panel job-panel">
                    <div className="panel-heading"><strong>Serviços recentes</strong><span>Ver todos ↗</span></div>
                    <div className="job-row"><span className="job-icon car-blue">CR</span><div className="job-info"><strong>Revisão preventiva</strong><small>Honda Civic · OS #1048</small></div><span className="pill pill-progress">Em serviço</span></div>
                    <div className="job-row"><span className="job-icon car-purple">FT</span><div className="job-info"><strong>Suspensão dianteira</strong><small>Fiat Toro · OS #1047</small></div><span className="pill pill-wait">Aguardando</span></div>
                    <div className="job-row"><span className="job-icon car-green">CV</span><div className="job-info"><strong>Troca de óleo</strong><small>Chevrolet Onix · OS #1046</small></div><span className="pill pill-done">Concluído</span></div>
                  </div>
                  <div className="mini-panel schedule-panel">
                    <div className="panel-heading"><strong>Agenda</strong><span>Hoje</span></div>
                    <div className="schedule-date"><strong>Hoje</strong><span>AGENDA<br />DA OFICINA</span></div>
                    <div className="schedule-line"><span>09:00</span><div><b>Diagnóstico</b><small>VW Polo</small></div></div>
                    <div className="schedule-line"><span>11:30</span><div><b>Revisão</b><small>Honda Civic</small></div></div>
                    <div className="schedule-line"><span>14:00</span><div><b>Entrega</b><small>Fiat Toro</small></div></div>
                  </div>
                </div>
                <div className="mini-footnote">Prévia ilustrativa · dados fictícios</div>
              </div>
            </div>
          </div>
          <div className="floating-note floating-note-top"><span className="floating-icon green"><Check size={15} /></span><div><strong>Fluxo mais claro</strong><small>Da entrada à entrega</small></div></div>
          <div className="floating-note floating-note-bottom"><span className="floating-icon navy"><Clock3 size={16} /></span><div><strong>Rotina organizada</strong><small>Menos informação perdida</small></div></div>
        </div>
      </div>
      <div className="container hero-bottom-line"><span>FEITO PARA A ROTINA REAL DA OFICINA</span><div className="hero-bottom-tags"><span>Atendimento</span><i /> <span>Operação</span><i /> <span>Gestão</span></div></div>
    </section>
  );
}
