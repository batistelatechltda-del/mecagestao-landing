import React from 'react';
import { TrendingUp, Users, Clock3, CheckCircle2, ArrowRight, Filter, MoreHorizontal } from 'lucide-react';

export default function DashboardPreview() {
  return (
    <section id="visao-geral" className="dashboard-section section-soft">
      <div className="container dashboard-layout">
        <div className="dashboard-copy">
          <span className="section-kicker">VISÃO DO NEGÓCIO</span>
          <h2>Entenda o que está acontecendo sem precisar perguntar a cada instante.</h2>
          <p>Uma prévia de como as informações importantes podem ficar organizadas em um painel fácil de consultar. O objetivo é dar contexto para decidir a próxima ação.</p>
          <div className="dashboard-points">
            <div className="dashboard-point"><span className="point-icon point-blue"><TrendingUp size={18} /></span><div><strong>Resumo operacional</strong><p>Consulte ordens, orçamentos e próximos passos.</p></div></div>
            <div className="dashboard-point"><span className="point-icon point-green"><Users size={18} /></span><div><strong>Cadastros relacionados</strong><p>Encontre dados de clientes e veículos com mais facilidade.</p></div></div>
            <div className="dashboard-point"><span className="point-icon point-violet"><Clock3 size={18} /></span><div><strong>Mais clareza nos prazos</strong><p>Tenha uma referência de agenda e andamento dos serviços.</p></div></div>
          </div>
          <a href="#demo" className="text-link">Ver como pode funcionar na sua oficina <ArrowRight size={17} /></a>
        </div>
        <div className="dashboard-stage">
          <div className="dashboard-app">
            <div className="app-side">
              <div className="app-brand"><span><CheckCircle2 size={16} /></span><b>Meca<span>Gestão</span></b></div>
              <div className="app-side-label">MENU</div>
              <div className="app-side-item active"><span>▦</span> Visão geral</div>
              <div className="app-side-item"><span>▤</span> Ordens de serviço</div>
              <div className="app-side-item"><span>▧</span> Orçamentos</div>
              <div className="app-side-item"><span>♧</span> Clientes e veículos</div>
              <div className="app-side-item"><span>◷</span> Agenda</div>
              <div className="app-side-item"><span>⌁</span> Financeiro</div>
              <div className="app-side-bottom"><span className="app-user-avatar">OF</span><div><b>Oficina exemplo</b><small>Ambiente demonstrativo</small></div></div>
            </div>
            <div className="app-content">
              <div className="app-content-header"><div><small>VISÃO GERAL DA OFICINA</small><h3>Bom dia! 👋</h3><p>Aqui está o resumo da sua oficina.</p></div><button type="button" className="app-filter" aria-label="Filtro ilustrativo"><Filter size={14} /> Este mês</button></div>
              <div className="app-kpis">
                <div><small>OS abertas</small><strong>08</strong><span className="kpi-sub"><span className="tiny-dot dot-blue" /> Em andamento</span><i className="kpi-deco deco-blue">▤</i></div>
                <div><small>Orçamentos</small><strong>12</strong><span className="kpi-sub"><span className="tiny-dot dot-orange" /> Aguardando</span><i className="kpi-deco deco-orange">＄</i></div>
                <div><small>Entregas hoje</small><strong>04</strong><span className="kpi-sub"><span className="tiny-dot dot-green" /> Na agenda</span><i className="kpi-deco deco-green">✓</i></div>
              </div>
              <div className="app-work-area">
                <div className="app-table-card"><div className="app-table-title"><b>Ordens recentes</b><MoreHorizontal size={18} /></div><div className="app-table-head"><span>VEÍCULO / SERVIÇO</span><span>STATUS</span></div>
                  <div className="app-table-row"><span className="table-car-icon">HC</span><span className="table-car-info"><b>Honda Civic</b><small>Revisão preventiva</small></span><span className="status-label status-blue">Em serviço</span></div>
                  <div className="app-table-row"><span className="table-car-icon violet-car">FT</span><span className="table-car-info"><b>Fiat Toro</b><small>Suspensão dianteira</small></span><span className="status-label status-orange">Aguardando</span></div>
                  <div className="app-table-row"><span className="table-car-icon green-car">CO</span><span className="table-car-info"><b>Chevrolet Onix</b><small>Troca de óleo</small></span><span className="status-label status-green">Concluído</span></div>
                </div>
                <div className="app-insights-card"><b>Atividade da semana</b><small>Ordens movimentadas</small><div className="chart-legend"><span><i /> Serviços</span><span className="chart-legend-right">Dados de exemplo</span></div><div className="bar-chart" aria-label="Gráfico ilustrativo de atividade semanal"><span style={{height:'36%'}} /><span style={{height:'54%'}} /><span style={{height:'45%'}} /><span style={{height:'76%'}} /><span className="bar-highlight" style={{height:'92%'}} /><span style={{height:'63%'}} /><span style={{height:'72%'}} /></div><div className="chart-days"><span>SEG</span><span>TER</span><span>QUA</span><span>QUI</span><span>SEX</span><span>SÁB</span><span>DOM</span></div></div>
              </div>
              <div className="app-footer-note">Interface conceitual · informações fictícias para demonstração</div>
            </div>
          </div>
          <div className="stage-note"><span><CheckCircle2 size={16} /></span> Uma prévia visual da experiência proposta <ArrowRight size={15} /></div>
        </div>
      </div>
    </section>
  );
}
