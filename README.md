# MecaGestão — Landing page

Landing page comercial responsiva construída com React, Vite e CSS próprio. Os dados exibidos no painel são ilustrativos e não representam clientes, receita ou métricas reais.

## Requisitos

- Node.js 20.19+ ou 22.12+
- npm

## Rodar localmente

```bash
npm install
npm run dev
```

Para validar a versão de produção:

```bash
npm run build
npm run preview
```

## Ativar o canal de contato do formulário

O formulário não envia dados até que um canal de contato seja configurado. Isso evita simular uma integração inexistente.

1. Copie `.env.example` para `.env`.
2. Preencha `VITE_WHATSAPP_NUMBER` (somente números, com código do país, DDD e número) **ou** `VITE_CONTACT_EMAIL` com um endereço comercial monitorado.
3. Reinicie o servidor Vite para carregar a variável.

Com WhatsApp configurado, o formulário prepara uma mensagem e abre a conversa para revisão do usuário. Com e-mail configurado, abre o programa de e-mail padrão com a solicitação preenchida. O envio final depende da ação da pessoa.

## Antes de publicar

- Configure um contato comercial real.
- Revise os recursos, disponibilidade, preços, termos e política de privacidade para refletirem o produto efetivamente entregue.
- Conecte o formulário a um backend/CRM se precisar registrar leads automaticamente.
- Substitua ou aprove os dados fictícios do painel de demonstração.
