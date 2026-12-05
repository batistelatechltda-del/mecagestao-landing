// Contatos e links usados em toda a landing page. Altere aqui (ou pelas variáveis do .env).
const digits = (value) => String(value || '').replace(/\D/g, '');

export const CONTACT = {
  name: 'Filipe',
  role: 'Desenvolvedor de soluções digitais e suporte técnico',
  whatsappNumber: digits(import.meta.env.VITE_WHATSAPP_NUMBER) || '5511919444940',
  whatsappDisplay: '(11) 91944-4940',
  instagramHandle: 'filipesuportetecnico',
  email: (import.meta.env.VITE_CONTACT_EMAIL || '').trim(),
  // Endereço do sistema publicado (tela de login dos clientes)
  systemUrl: (import.meta.env.VITE_SYSTEM_URL || 'https://mecagestao-full-y3do.vercel.app').trim(),
};

export const whatsappLink = (message) =>
  `https://wa.me/${CONTACT.whatsappNumber}${message ? `?text=${encodeURIComponent(message)}` : ''}`;

export const instagramLink = `https://instagram.com/${CONTACT.instagramHandle}`;

export const DEFAULT_WHATSAPP_MESSAGE = 'Olá, Filipe! Vi o site do MecaGestão e quero saber mais sobre o sistema para a minha oficina.';
