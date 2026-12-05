import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Phone, Building2, ArrowUpRight } from 'lucide-react';
import { InstagramIcon, WhatsAppIcon } from './BrandIcons';
import { CONTACT, whatsappLink, instagramLink, DEFAULT_WHATSAPP_MESSAGE } from '../config/contact';

const CONTACT_EMAIL = CONTACT.email;
const WHATSAPP_NUMBER = CONTACT.whatsappNumber;

export default function DemoForm() {
  const [form, setForm] = useState({ name: '', workshop: '', phone: '', email: '', size: '1–3 pessoas', message: '' });
  const [feedback, setFeedback] = useState({ type: '', text: '' });

  function updateField(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    if (feedback.text) setFeedback({ type: '', text: '' });
  }

  function handleSubmit(event) {
    event.preventDefault();
    const leadMessage = [
      'Olá! Gostaria de conhecer o MecaGestão.',
      `Nome: ${form.name}`,
      `Oficina: ${form.workshop}`,
      `Telefone: ${form.phone}`,
      `E-mail: ${form.email || 'Não informado'}`,
      `Tamanho da equipe: ${form.size}`,
      `O que gostaria de organizar: ${form.message || 'Não informado'}`,
    ].join('\n');

    if (WHATSAPP_NUMBER) {
      const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(leadMessage)}`;
      window.open(url, '_blank', 'noopener,noreferrer');
      setFeedback({ type: 'success', text: 'Sua solicitação foi preparada no WhatsApp. Confira a mensagem antes de enviá-la.' });
      return;
    }

    if (CONTACT_EMAIL) {
      const subject = encodeURIComponent(`Demonstração MecaGestão — ${form.workshop}`);
      window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${encodeURIComponent(leadMessage)}`;
      setFeedback({ type: 'success', text: 'Seu aplicativo de e-mail foi aberto com os dados preenchidos. Envie a mensagem para concluir a solicitação.' });
      return;
    }

    setFeedback({ type: 'notice', text: 'O formulário está em modo de pré-lançamento e seus dados não foram enviados. Para ativar o contato, configure VITE_WHATSAPP_NUMBER ou VITE_CONTACT_EMAIL no arquivo .env.' });
  }

  return (
    <section id="demo" className="demo-section">
      <div className="container demo-layout">
        <div className="demo-copy">
          <span className="section-kicker section-kicker-light">PRÓXIMO PASSO</span>
          <h2>Vamos conversar sobre a rotina da sua oficina?</h2>
          <p>Conte um pouco sobre seu negócio e quais processos gostaria de organizar. A demonstração pode partir dos desafios que fazem parte do seu dia a dia.</p>
          <div className="demo-assurance"><span><CheckCircle2 size={18} /></span><div><strong>Uma conversa sem compromisso</strong><small>Entenda a proposta e tire suas dúvidas antes de decidir.</small></div></div>
          <div className="demo-direct">
            <small>OU FALE DIRETO COMIGO</small>
            <a className="demo-direct-card" href={whatsappLink(DEFAULT_WHATSAPP_MESSAGE)} target="_blank" rel="noopener noreferrer"><span className="demo-direct-icon whatsapp"><WhatsAppIcon size={20} /></span><div><strong>WhatsApp</strong><span>{CONTACT.whatsappDisplay}</span></div><ArrowUpRight size={16} /></a>
            <a className="demo-direct-card" href={instagramLink} target="_blank" rel="noopener noreferrer"><span className="demo-direct-icon instagram"><InstagramIcon size={19} /></span><div><strong>Instagram</strong><span>@{CONTACT.instagramHandle}</span></div><ArrowUpRight size={16} /></a>
          </div>
        </div>
        <form className="demo-form" onSubmit={handleSubmit}>
          <div className="form-heading"><div><span className="form-step">PEDIDO DE DEMONSTRAÇÃO</span><h3>Vamos nos conhecer.</h3></div><span className="form-icon"><Building2 size={21} /></span></div>
          <div className="form-grid">
            <label>Seu nome *<input name="name" autoComplete="name" value={form.name} onChange={updateField} placeholder="Como podemos chamar você?" required /></label>
            <label>Nome da oficina *<input name="workshop" autoComplete="organization" value={form.workshop} onChange={updateField} placeholder="Nome do negócio" required /></label>
            <label>Telefone / WhatsApp *<input name="phone" type="tel" autoComplete="tel" value={form.phone} onChange={updateField} placeholder="(11) 99999-9999" required /></label>
            <label>E-mail<input name="email" type="email" autoComplete="email" value={form.email} onChange={updateField} placeholder="voce@empresa.com.br" /></label>
            <label className="form-full">Tamanho da equipe<select name="size" value={form.size} onChange={updateField}><option>Somente eu</option><option>1–3 pessoas</option><option>4–8 pessoas</option><option>9 ou mais pessoas</option><option>Mais de uma unidade</option></select></label>
            <label className="form-full">Qual é o principal desafio hoje?<textarea name="message" rows="3" value={form.message} onChange={updateField} placeholder="Ex.: organizar ordens de serviço, estoque ou financeiro…" /></label>
          </div>
          <button className="button button-primary button-submit" type="submit">Enviar pelo WhatsApp <ArrowRight size={18} /></button>
          <p className="form-privacy"><Phone size={13} /> Ao enviar, o WhatsApp abre com a mensagem pronta para você revisar. Nada é enviado sem a sua confirmação.</p>
          {feedback.text && <p className={`form-feedback ${feedback.type}`} role="status">{feedback.text}</p>}
        </form>
      </div>
    </section>
  );
}
