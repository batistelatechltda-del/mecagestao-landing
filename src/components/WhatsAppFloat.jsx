import React from 'react';
import { WhatsAppIcon } from './BrandIcons';
import { whatsappLink, DEFAULT_WHATSAPP_MESSAGE } from '../config/contact';

export default function WhatsAppFloat() {
  return (
    <a className="whatsapp-float" href={whatsappLink(DEFAULT_WHATSAPP_MESSAGE)} target="_blank" rel="noopener noreferrer" aria-label="Conversar pelo WhatsApp">
      <WhatsAppIcon size={26} />
      <span className="whatsapp-float-label">Fale comigo</span>
    </a>
  );
}
