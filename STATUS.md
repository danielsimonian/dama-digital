# STATUS.md — DAMA Digital

**Last updated:** 2026-12-20

---

## Active Focus

Tudo no Design System v2 e em produção: `/painel`, site público, portal do cliente e proposta pública. E-mail oficial `contato@` na Hostinger desde 20/12/2026. Próximos: catálogo de preços, conferências no celular.

---

## Last Session Summary (20/12/2026) — PRs #28–#30 — e-mail na Hostinger

- **Caixa nova:** `contato@damadigitalcriativa.com.br` na Hostinger (Business Email Starter, vence 20/12/2027), configurada no webmail e no app Mail do iPhone (IMAP `imap.hostinger.com:993`, SMTP `smtp.hostinger.com:465`, SSL)
- **Formulário do site** continua pelo Resend; o aviso interno agora vai para o `contato@` (#28). Testado em local e em produção: aviso e confirmação chegaram na caixa. Registros de DNS do Resend ficam (são o que permite o envio em nome do `contato@`)
- **MCPs da Hostinger** no Claude Code (config local, fora do repo): `hostinger` (OAuth — conta, DNS, hospedagem; não lê e-mail) e `hostinger-mail` (token da Agentic Mail — lê, busca, move e manda). Documentado no `CLAUDE.md` (#29)
- **Assinaturas de e-mail** (Daniel e Marcella) no estilo do DS: logo como imagem única `public/images/assinatura-logo.png` (#30 — não mover/apagar, as assinaturas apontam para ela), nome e contatos sem cor fixa (seguem o modo claro/escuro), secundários em `#807E7B`. No webmail colada pelo modo código-fonte; no iPhone copiada de um e-mail + "Desfazer Alteração de Atributos". Nome de remetente "DAMA Digital" ajustado no webmail
- Testes de e-mail apagados da caixa. Logo ao lado do remetente (BIMI) descartado: exige DMARC `quarantine`/`reject`, marca registrada e certificado VMC pago
- Lições: copiar HTML do Chrome põe `color: rgb(0,0,0)` na raiz e quebra o modo escuro (colar no modo código); editor do webmail descarta `align`/`valign` de célula (usar imagem pronta); variável `RESEND_TO_INTERNO` na Vercel vale mais que o padrão do código

---

## Session Summary (17/12/2026) — branch `feat/app-myimpostor`

- **MyImpostor** é o terceiro app da DAMA Apps: cartão em `techApps`, ícone em `public/apps/` e LP em `/tech/app/myimpostor`, com o visual do jogo (tudo em `.mimp`) e uma carta que a pessoa segura para ver a palavra
- A LP é **cópia** da que está em `danielsimonian-dev` (`components/apps/myimpostor` e `content/apps/myimpostor.ts`), só em pt: mudou num, mudar no outro
- As grades de apps em `/tech` e `/tech/app` passaram a três colunas no computador

---

## Session Summary (11/12/2026) — PR #23

- **Projetos da DAMA Tech** (`/tech`, seção 02) agora em dois grupos com rótulo e contagem: **Sistemas** (Ranking BT, PlayStock, Clinup) e **Sites** (Instituto Dr. Higor Contel, Escola Simonian de Música, Maxwell Rodrigues). Regra da ordem: o mais forte em cima, não o mais antigo. A lista do topo (`deploy --status`) segue a mesma ordem — **06 no ar**
- **Novo projeto:** Instituto Dr. Higor Contel (drhigorcontel.com.br), logo = símbolo prata da identidade original (`public/images/projects/higor-contel-logo.png`)
- Campo novo `tipo: 'sistema' | 'site'` em `Project` (`components/ds/cards.tsx`); a `/tech` monta os grupos por ele
- **danielsimonian.dev fora dos projetos** (decisão do Daniel): é portfólio pessoal e a frente Soluções dele vende a mesma coisa que a DAMA Tech. Virou link `danielsimonian.dev ↗` no card do Daniel na Home (campo opcional `link` em `Member`, preenchido em `members` no `lib/site-data.ts`)
- Lição: `/tech/app/mypokerclub` "sem estilo" em local era o `next dev` iniciado antes do `styles/mypokerclub.css` existir — reiniciar resolveu. Produção estava certa

---

## Session Summary (10/12/2026) — PR #21

- **DAMA Apps** no `/tech`: a seção 04 deixou de ser "DAMA Labs" e mostra os apps próprios — MyPokerClub e MyBabyMonitor (ícone, descrição, "Em teste", plataformas). Dados em `techApps` (`lib/site-data.ts`), cartão `AppCard` em `components/ds/cards.tsx`, ícones em `public/apps/`
- **`/tech/app`**: índice dos apps no DS v2
- **`/tech/app/mypokerclub`** (+ `/privacidade` e `/termos`): LP trazida de `poker-pay/site` (branch `site/lp`), só pt (textos es/en ficam no código). Visual próprio do app; tokens `mpc-*` em `styles/mypokerclub.css` e tudo dentro de `.mpc`
- **`/tech/app/mybabymonitor`**: LP trazida de `baby-monitor/landing` (branch `landing-page`), HTML original em `conteudo.ts` + CSS escopado em `.mbm`
- As LPs são **cópias**: mudança na LP do app não chega aqui sozinha. Botões "Abrir o app" apontam para as versões de teste na Vercel
- `/labs` e a coluna "Labs" do rodapé continuam como estavam
- Lições: Turbopack não pegou um `@import` novo no `globals.css` nem reiniciando — só apagando `.next`; fonte do `next/font` aplicada num elemento (não no `<html>`) precisa de `@theme inline`, senão a variável resolve vazia na raiz

**Pendências desta parte:** trocar os links "Abrir o app" quando houver domínio/loja; `contato@mypokerclub.app` citado na privacidade ainda não existe; decidir se o Labs sai do site.

---

## Session Summary (22/10/2026) — PRs #11–#20

- **E-mails do formulário** no estilo do DS (#11)
- **`/labs` no DS**, `/admin` antigo e site antigo apagados, preços do `/designsystem` como "valor de exemplo" (#12); links para o `/labs` no rodapé e na `/tech` (#13)
- **Pessoas → Clientes** (há clientes que são empresas) + **página por cliente** `/painel/clientes/[id]`: recebido, a receber, em atraso, orçamentos aprovados, por divisão, financeiro com filtros, orçamentos com valor, aulas, histórico na agenda, conteúdo e portal (#15). `/painel/pessoas` redireciona
- **Portal do cliente no DS** via RPC nova `portal_painel` (já filtra pelos interruptores da ficha no banco) (#16). Por decisão do Daniel, o cliente **não vê o total que já pagou** — só a pagar, em atraso e cada cobrança com status (#19)
- **Proposta pública no DS** (#18): tema claro, acento da divisão, aprovação com confirmação, pacotes, "Baixar PDF" pela impressão, datas sem erro de fuso
- **Correções**: contorno de foco cortado — causa raiz era `.ds :focus-visible` fora de `@layer` (#14, #17); diagrama da Home invisível no iPhone — `whileInView` em filhos de SVG trocado por `useInView` no wrapper (#20)

---

## Last Session Summary (21/10/2026)

**`/painel` — admin novo (PRs #1, #3–#8), substitui o `/admin`:**
- Telas: Início (hoje, KPIs), Clientes (lista com ficha rápida + página dedicada `/painel/clientes/[id]` com totais, por divisão, financeiro, orçamentos, aulas, histórico, conteúdo e portal; `/painel/pessoas` redireciona), Agenda (semana, presença, reposição), Financeiro, Orçamentos (gerador v2), Catálogo, ⌘K
- Banco (`supabase/migrations/`): `catalogo_servicos`, `orcamento_versoes`, `lancamentos` (gatilho gera parcelas ao aprovar orçamento), `matriculas`, `pacotes_aulas`, `eventos_agenda` (`gerar_aulas` materializa aulas semanais; `aplicar_presenca` consome crédito)
- Regras das aulas: pacote antecipado de 4 aulas (R$ 400) ou avulsa (R$ 130); horário fixo semanal; uma sala; realizada e falta gastam crédito, justificada não (permite reposição)
- Histórico migrado: `servicos` (23) e `sessoes` (54) → `lancamentos`/`eventos_agenda` (coluna `legado`); tabelas antigas intactas. Orçamentos aprovados antes do painel não geraram lançamentos
- Portal do cliente no DS v2 (22/10/2026), via `portal_painel`: a pagar e em atraso (o total já pago fica só no painel), sessões/aulas (pacote e presença), financeiro, conteúdo e orçamentos. `portal_dados` fica só por compatibilidade
- Proposta pública `/orcamento/[slug]` no DS v2 (22/10/2026): tema claro, acento da divisão, aprovação com confirmação, pacotes, "Baixar PDF" pela impressão
- `/admin` antigo apagado; endereços antigos redirecionam para o `/painel` (`next.config.ts`). Os 2 orçamentos com pacotes (vencidos em 30/06) foram marcados como expirados

**Segurança (PR #2 e #7):**
- RLS: tabelas só para `public.equipe` (3 contas) via `is_equipe()`; portal e orçamento público só por funções SECURITY DEFINER
- Senha do portal com hash bcrypt (`clientes.senha_hash`; gatilho `clientes_protege_senha` converte o que for gravado em `senha_acesso` e apaga o texto). Ninguém vê a senha — a equipe gera outra na ficha da pessoa. Bloqueio após 10 erros em 15 min
- Dashboard: signup desligado; leaked password protection exige plano Pro (fica desligado)
- Usuário novo do admin precisa entrar em `public.equipe`

**Site público no DS v2 (PRs #9 e #10):**
- Home, `/tech`, `/sports`, `/sports/[slug]`, `/studio`, `/studio/artistas` usam `components/ds` (`SitePage`, `SiteSection`, `ContactSection` em `components/ds/page.tsx`)
- Conteúdo centralizado em `lib/site-data.ts` (projetos, torneios, catálogo de 40 lançamentos, serviços…)
- Briefing com envio real pelo `/api/send` e a divisão já escolhida em cada página
- `/labs` (índice) no DS; Poker Pay e Fidelidade mantêm a interface própria. Seções e header/footer antigos apagados
- E-mails do formulário no estilo do DS (`lib/email-templates.ts`)

---

## Previous Session (20/10/2026)

Commits em `main`: `ec3af0a` (design system do site) + `ec38115` (design system do admin). Ambos no ar.

**Prompt de design system:**
- `Design System/PROMPT DAMA.md` — prompt do Orbit adaptado para a DAMA (Prompt 1 = biblioteca; Prompt 2 = nova Home, ainda não executado). Pasta fora do git.
- Referências: Golden Suisse (Cosmos — preto, hairlines, círculos, diagramas de nós) e Polar "Agent-first Billing" (título em 2 linhas com 2ª em cinza, CTA `[ mono ]`, cards numerados 01–10 com cantos marcados, ilustração em traço).

**`/designsystem` — catálogo do site (28 seções):**
- Tokens escopados em `.ds` em `styles/dama-ds.css` (importado no `globals.css`; não altera os tokens do site atual). Tema escuro padrão + claro via `data-theme`; acento por divisão via `data-divisao`.
- Fontes Geist + Geist Mono carregadas só na rota (`app/designsystem/layout.tsx`, `noindex`).
- Componentes em `components/ds/`: `primitives`, `fields`, `interactive` (dropdown, accordion, tabs, paginação, modal, drawer, toast), `line-art` (10 ilustrações), `diagram` (diagrama das 3 divisões + processo), `cards`, `media` (galeria + lightbox, reel), `site` (header, hero, footer, WhatsApp), `contact-form` (briefing em 3 etapas).

**`/designsystem/admin` — admin novo (só visual, dados fictícios):**
- Componentes em `components/ds/admin/`: `shell` (sidebar, ⌘K, troca Daniel/Marcella), `display` (KPI, pacote de horas, frequência, linha do tempo, status), `table` (DataTable), `agenda` (semana + presença), `finance-chart` (recebido × a receber, 1 cor + textura), `quote-builder` (gerador v2 com catálogo, parcelas e container queries).
- Protótipo navegável com 6 telas + portal do aluno (mobile).
- Paleta das divisões reprovou no validador de daltonismo (verde × tijolo) → gráficos não separam divisão só por cor.

---

## Pendências

- **Catálogo de preços** do `/painel` vazio — o `/designsystem` mostra os cards de serviço como "valor de exemplo"
- **Orçamentos com pacotes:** o gerador v2 não monta pacotes (trazer se voltar a usar)
- Vídeos reais (`tech-placeholder.mp4`, `studio-placeholder.mp4` não são mais usados nas páginas novas)
- **Conferir no iPhone:** diagrama da Home (PR #20), portal e proposta; PDF da proposta em A4
- **Decisão do Daniel:** esconder "Aprovar" na proposta quando a validade passou (hoje continua aparecendo se o status for enviado/visualizado)

---

## Previous Session (11/06/2026)

Dois commits em `main`: `57b245d` + `d56f798`

**DAMA Sports — páginas de torneio:**
- Criada `lib/sports-events.ts` — fonte única de verdade para todos os torneios (tipo, slugs, galeria, reels, sponsors, stats)
- Criada `app/sports/[slug]/page.tsx` — página individual de torneio com reel (autoplay muted loop), mosaico de fotos orientation-aware (portrait/landscape), stats, parceiros
- Mosaico mobile: 4 linhas (landscape = linha inteira, 2 portraits = lado a lado) via `grid-cols-2` sem `grid-rows-N` + aspect-ratio por célula
- Slug/pasta renomeados: `open-spfc` → `6o-open-spfc` em tudo (dados, imagens, vídeo)
- Logos de parceiros: 8 novos em `/images/clients/` (addera, anglo-morumbi, areiabar, coroteice, mindcourt, nandabani, rktco, sacaecorre)
- Campo `zoom?: boolean` em sponsors para logos quadrados que mostram fundo

**DAMA Sports — `/sports`:**
- Parceiros derivados automaticamente dos `sponsors` de todos os torneios + `extraClients` legados (deduplicados por logo path)
- Todos os 3 torneios atualizados para `realizado`; seção "Torneios realizados" com logo + LastEventCard

**Home:**
- Painel Sports atualizado: "✓ Último torneio — 6º Open SPFC"; Seletiva + Open Santos riscados como realizados

**Footer:** logo mobile reduzido para `w-36 md:w-full`

---

## Notes

- Fluxo: uma branch por entrega → PR para `main` → Daniel revisa no preview da Vercel e faz o merge. Link do preview: pegar no comentário do bot da Vercel na PR (nomes longos são truncados)
- Supabase free tier pausa após ~1 semana sem uso
- Vídeo `reel.mp4` (67MB) acima do limite de 50MB recomendado pelo GitHub — considerar Vercel Blob ou comprimir mais
