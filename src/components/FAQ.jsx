import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const questions = [
  { question: 'O MecaGestão funciona no celular?', answer: 'A proposta é oferecer uma experiência web responsiva, para consultar a gestão em telas diferentes. O funcionamento da versão final deve ser confirmado durante a demonstração.' },
  { question: 'Já posso migrar os dados da minha oficina?', answer: 'A possibilidade de importação depende do formato e da qualidade dos dados atuais. Na conversa inicial, podemos mapear o que precisa ser transferido e definir o escopo.' },
  { question: 'O sistema já emite notas fiscais ou envia mensagens pelo WhatsApp?', answer: 'Esta landing page apresenta a proposta do produto, não uma lista de integrações já homologadas. Disponibilidade fiscal e canais de mensagem precisam ser confirmados antes de qualquer contratação.' },
  { question: 'Como funciona o preço?', answer: 'O valor depende do escopo, da quantidade de usuários e dos recursos necessários. A proposta comercial deve ser apresentada antes de qualquer compromisso.' },
  { question: 'Como meus dados serão protegidos?', answer: 'Antes da implantação, serão informados os detalhes de hospedagem, controle de acesso, backup, tratamento de dados e responsabilidades. Não utilize dados reais nesta prévia comercial.' },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);
  return (
    <section id="faq" className="section faq-section section-soft">
      <div className="container faq-layout">
        <div className="faq-intro"><span className="section-kicker">PERGUNTAS FREQUENTES</span><h2>Dúvidas antes de dar o próximo passo?</h2><p>Prefere conversar sobre a rotina específica da sua oficina? Envie uma solicitação para combinar uma demonstração.</p><a className="text-link" href="#demo">Falar sobre uma demonstração <span>↗</span></a></div>
        <div className="faq-list">
          {questions.map((item, index) => {
            const expanded = index === openIndex;
            const answerId = `faq-answer-${index}`;
            return <article className={`faq-item ${expanded ? 'faq-item-open' : ''}`} key={item.question}>
              <h3><button type="button" aria-expanded={expanded} aria-controls={answerId} onClick={() => setOpenIndex(expanded ? -1 : index)}>{item.question}<span className="faq-chevron"><ChevronDown size={19} /></span></button></h3>
              {expanded && <div className="faq-answer" id={answerId}><p>{item.answer}</p></div>}
            </article>;
          })}
        </div>
      </div>
    </section>
  );
}
