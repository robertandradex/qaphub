# Changelog

Todas as alterações notáveis deste projeto são documentadas neste arquivo.

O formato segue o padrão [Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/).

## [2.2.0] - 2026-12-10

### Added
- Página explicativa dedicada `/redacao-policial` (`QapHubIa.tsx`) com passo a passo para instalação e uso da Skill **REDAÇÃO POLICIAL** no Google Gemini (`@redacaopolicial`).
- Link **GESTÃO BÉLICA - CMBEL** na aba Administrativa.
- Arquivo `vercel.json` com rewrites SPA para acesso direto às rotas internas em produção.
- Arquivo `LICENSE` (MIT) e documentação completa de portfólio no `README.md`.

### Changed
- Atualização do link de IA na aba Operacional para a nova rota guiada `/redacao-policial`.
- Definição de idioma principal `pt-BR` no `index.html` e atualização de metadados no `package.json`.

### Removed
- Remoção de scripts temporários de inspeção (`inspect_rss.js`, `verify_news.js`) e componentes legados sem uso no projeto.

## [2.1.0] - 2026-07-23

### Added
- Módulo `ChecklistOperacional` com **17 procedimentos operacionais** interativos, barra de progresso, marcação *feito/N/A* e cópia formatada.
- Ordenação inteligente dos cards de procedimento com **cooldown de 1 hora** para evitar reordenação durante o atendimento de uma ocorrência.
- Layout responsivo em **Bento Box** no desktop para o Painel Tático (`LinksAccordionSection`).
- Sub-acordeão de **Certidões / Nada Consta** e novos links operacionais e administrativos (como `SINARM CAC` e redefinição de senha).

## [2.0.0] - 2026-05-29

### Added
- Painel Tático v2 com categorias **Operacional**, **Administrativo** e **Trânsito** e seção automática de **Frequentes**.
- Gestão de escalas de serviço (`ShiftCalendarSection` e `WeeklyScaleWidget`) com suporte a presets, ciclos personalizados, **Folgão** e folgas fixas.
- Modal de contatos de Rádio Operadores (`RadioContactsModal`) com atalhos diretos para WhatsApp.
- Feed de notícias operacionais (`NewsFeed` — QAP News) com filtragem de termos.
- Central de Reportes (`FeedbackModal`), popup de avisos (`AnnouncementPopup`) e painel administrativo (`/admin`).
