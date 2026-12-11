<div align="center">
  <img src="./public/preview-qaphub.png" alt="QAP Hub — Painel Tático" width="680" />

  <h1>QAP Hub — Painel Tático</h1>

  <p>
    Central operacional mobile-first para acesso rápido a sistemas, checklists interativos de ocorrências, gestão de escalas de serviço e apoio à redação técnica com IA.
  </p>

  <p>
    <a href="https://qaphub.vercel.app" target="_blank" rel="noopener noreferrer"><strong>Acessar Aplicação em Produção</strong></a>
  </p>

  <p>
    <img src="https://img.shields.io/badge/React-18-20232A?style=flat&logo=react&logoColor=61DAFB" alt="React 18" />
    <img src="https://img.shields.io/badge/TypeScript-5.8-3178C6?style=flat&logo=typescript&logoColor=white" alt="TypeScript" />
    <img src="https://img.shields.io/badge/Vite-5.4-646CFF?style=flat&logo=vite&logoColor=white" alt="Vite" />
    <img src="https://img.shields.io/badge/Tailwind_CSS-3.4-06B6D4?style=flat&logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
    <img src="https://img.shields.io/badge/Deploy-Vercel-000000?style=flat&logo=vercel&logoColor=white" alt="Vercel" />
    <img src="https://img.shields.io/badge/License-MIT-emerald.svg" alt="MIT License" />
  </p>
</div>

---

## Sobre o Projeto

Profissionais da segurança pública lidam diariamente com dezenas de sistemas dispersos (consultas, boletins, processos judiciais, portais administrativos e trânsito), além da necessidade de conferir protocolos operacionais sob pressão durante o atendimento de ocorrências.

O **QAP Hub** resolve esse problema reunindo tudo em uma interface única, escura (*dark tactical UI*), responsiva e pensada para uso com uma mão no celular em serviço — mas com painel em formato **Bento Box** no desktop.

## Capturas de Tela

### Experiência Mobile (Smartphone)

O projeto foi desenhado prioritariamente para uso com uma mão no celular durante o serviço operacional:

<div align="center">
  <table>
    <tr>
      <td align="center" valign="top" width="33%">
        <img src="./docs/screenshots/06-painel-mobile-home.png" alt="Painel Tático — Tela Inicial Mobile" width="240" />
        <br />
        <sub><strong>Painel Tático (Tela Inicial)</strong><br />Previsão de 7 dias, acessos frequentes e menu tático</sub>
      </td>
      <td align="center" valign="top" width="33%">
        <img src="./docs/screenshots/07-operacional-mobile.png" alt="Aba Operacional no Smartphone" width="240" />
        <br />
        <sub><strong>Acesso Rápido (Operacional)</strong><br />Atalhos por categoria com detecção Android/iOS/Web</sub>
      </td>
      <td align="center" valign="top" width="33%">
        <img src="./docs/screenshots/02-escala-calendario.png" alt="Calendário de Escalas" width="240" />
        <br />
        <sub><strong>Calendário de Escalas</strong><br />Presets (12x36, 24x72, ADM), Folgão e ciclos customizados</sub>
      </td>
    </tr>
    <tr>
      <td align="center" valign="top" width="33%">
        <img src="./docs/screenshots/03-checklist-grid.png" alt="Checklists Operacionais" width="240" />
        <br />
        <sub><strong>Checklists Operacionais</strong><br />17 ocorrências com progresso e cooldown de 1h</sub>
      </td>
      <td align="center" valign="top" width="33%">
        <img src="./docs/screenshots/04-checklist-procedimento.png" alt="Checklist Interativo" width="240" />
        <br />
        <sub><strong>Checklist Interativo</strong><br />Marcação feito / N/A e cópia formatada</sub>
      </td>
      <td align="center" valign="top" width="33%">
        <img src="./docs/screenshots/05-redacao-policial.png" alt="Redação Policial — Habilidade Gemini" width="240" />
        <br />
        <sub><strong>Redação Policial (Skill Gemini)</strong><br />Guia em 3 passos e comando <code>@redacaopolicial</code></sub>
      </td>
    </tr>
  </table>
</div>

### Visão Desktop (Bento Box)

Em telas maiores, o painel se adapta automaticamente para visualização lado a lado:

<div align="center">
  <img src="./docs/screenshots/01-painel-tatico-desktop.png" alt="Painel Tático Desktop (Bento Box, Próximos 7 Dias e Frequentes)" width="780" />
</div>

## Principais Funcionalidades

- **Painel de Links por Categoria (`Operacional`, `Administrativo`, `Trânsito`)**
  - Detecção automática de plataforma (`Android`, `iOS` e `Web`) para direcionar diretamente ao app nativo ou portal web correspondente.
  - Seção **Frequentes** gerada automaticamente a partir dos acessos locais (`localStorage`).
  - Layout adaptativo: **Acordeão** no mobile/tablet e **Bento Box** no desktop.
  - Sub-acordeão dedicado para **Certidões / Nada Consta** dentro da aba administrativa.

- **Checklists de Procedimentos Operacionais (`ChecklistOperacional`)**
  - **17 tipos de ocorrências** mapeadas com itens interativos (*feito*, *pendente* e *N/A*), observações táticas e barra de progresso em tempo real.
  - Cópia rápida de um procedimento específico ou de todos os protocolos formatados para WhatsApp e relatórios.
  - Ordenação automática dos cards pelos mais usados com **cooldown de 1 hora**, evitando que os cards mudem de posição durante uma ocorrência em andamento.

- **Gestão de Escala de Serviço (`ShiftCalendarSection` & `WeeklyScaleWidget`)**
  - Presets prontos (`12x36`, `12x60`, `24x72`, `8x40`, `ADM`) e construtor de **ciclos customizados**.
  - Suporte à regra de **Folgão** (folga extra periódica a cada *N* plantões) e **folgas fixas** por dia da semana.
  - Widget no topo da página exibindo a previsão dos **próximos 7 dias** (Plantão, Folga ou Sobreaviso).

- **Redação Policial — Habilidade Gemini (`/redacao-policial`)**
  - Guia passo a passo para instalação única da Skill no **Google Gemini** e uso em qualquer conversa através da menção `@redacaopolicial`, com botão de cópia rápida.

- **Contatos de Rádio Operadores (`RadioContactsModal`)**
  - Modal com busca visual separada por **Batalhões de Área** e **Unidades Especializadas**, com atalhos diretos para WhatsApp.

- **Central de Reportes e Painel Administrativo (`/admin`)**
  - Canal de feedback integrado para envio de sugestões e reporte de erros.
  - Área administrativa protegida para gerenciamento de avisos (`AnnouncementPopup`) e customização de links.

## Tecnologias Utilizadas

- **Core:** React 18, TypeScript, Vite
- **Estilização & UI:** Tailwind CSS, shadcn/ui, Radix UI, Lucide React
- **Roteamento & Estado:** React Router DOM, TanStack Query, `localStorage` para persistência local
- **Datas & Utilitários:** `date-fns` (localidade `pt-BR`), `clsx`, `tailwind-merge`
- **Hospedagem:** Vercel (SPA routing via `vercel.json`)

## Estrutura do Projeto

```text
qaphub/
├── docs/
│   └── screenshots/            # Capturas de tela das funcionalidades (README)
├── public/                     # Assets estáticos, manifest PWA e imagem de preview
├── src/
│   ├── components/
│   │   ├── AnnouncementPopup.tsx
│   │   ├── landing/            # Módulos principais do Painel Tático
│   │   │   ├── ChecklistOperacional.tsx
│   │   │   ├── FavoritesSection.tsx
│   │   │   ├── FeedbackModal.tsx
│   │   │   ├── Footer.tsx
│   │   │   ├── LinksAccordionSection.tsx
│   │   │   ├── Navigation.tsx
│   │   │   ├── RadioContactsModal.tsx
│   │   │   ├── ShiftCalendarSection.tsx
│   │   │   └── WeeklyScaleWidget.tsx
│   │   └── ui/                 # Componentes base (shadcn/ui + Radix)
│   ├── config/
│   │   └── links.ts            # Catálogo tipado de links (Operacional, Admin, Trânsito)
│   ├── data/
│   │   └── procedimentos.ts    # Base estruturada dos 17 checklists operacionais
│   ├── hooks/
│   │   ├── use-mobile.tsx
│   │   ├── use-toast.ts
│   │   └── useShiftStatus.ts   # Motor de cálculo de escalas, ciclos e folgão
│   ├── lib/
│   │   └── utils.ts
│   ├── pages/
│   │   ├── Admin.tsx           # Painel administrativo (/admin)
│   │   ├── Index.tsx           # Página principal (Painel Tático)
│   │   ├── NotFound.tsx
│   │   └── QapHubIa.tsx        # Guia da Skill Redação Policial (/redacao-policial)
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── CHANGELOG.md
├── LICENSE
├── package.json
└── vercel.json
```

## Como Executar Localmente

Pré-requisitos: **Node.js 18+** e **npm**.

```bash
# 1. Clone o repositório
git clone https://github.com/robertandradex/qaphub.git

# 2. Acesse a pasta do projeto
cd qaphub

# 3. Instale as dependências
npm install

# 4. Inicie o servidor de desenvolvimento
npm run dev
```

Outros scripts disponíveis:

```bash
npm run build    # Gera o build de produção em dist/
npm run preview  # Pré-visualiza o build de produção localmente
npm run lint     # Executa o ESLint no projeto
```

## Deploy

O deploy é feito automaticamente na **Vercel** a cada push na branch `main`. O arquivo [`vercel.json`](./vercel.json) configura o rewrite de todas as rotas para `/index.html`, garantindo o funcionamento direto de rotas internas da SPA como `/redacao-policial` e `/admin`.

## Licença

Distribuído sob a licença **MIT**. Veja o arquivo [`LICENSE`](./LICENSE) para mais detalhes.

---

Desenvolvido por **Robert Andrade** • [github.com/robertandradex](https://github.com/robertandradex)
