# SKYLINE — Estrutura completa do site
### código · seções · textos · imagens

Este documento é o mapa integral do site. O código existe em **duas versões equivalentes**:

| Versão | Onde | Uso |
|---|---|---|
| **Arquivo único** | `index.html` (473 KB) | Produção / publicar: CSS, JS e imagens embutidos (base64). Zero dependências de arquivo. |
| **Separada (dev)** | pasta `codigo/` | Ler, estudar e editar: HTML legível + `css/styles.css` + `js/script.js` + `img/*.png` |

```
skyline-site/
├── index.html                  ← site completo (1 arquivo, produção)
├── ESTRUTURA.md                ← este mapa
├── README.md                   ← como publicar e personalizar
└── codigo/                     ← versão separada para leitura/edição
    ├── index.html              (52 KB — só estrutura + textos)
    ├── css/styles.css          (37 KB — todo o estilo, comentado por blocos)
    ├── js/script.js            (11 KB — todas as interações)
    └── img/
        ├── estrela-cromada.png (48 KB — render chrome oficial)
        └── fita-cromada.png    (224 KB — render metal líquido oficial)
```

---

## 1. MAPA DE SEÇÕES (ordem em que aparecem)

### 0 · `<head>` — metadados
- **Title:** `SKYLINE — O céu é o limite. Estúdio criativo de marketing digital, design e branding`
- **Description:** `Skyline é um estúdio criativo de marketing digital, design gráfico, branding e desenvolvimento de sites. Estratégia, criatividade e tecnologia para marcas que ultrapassam a linha do horizonte.`
- **theme-color:** `#0A0B2A` · **og:title:** `SKYLINE — O céu é o limite.`
- **Fontes (guia v2):** Montserrat (300–800), Fraunces Italic, Space Mono — Google Fonts com fallback de sistema
- **Favicon:** data-URI SVG com o símbolo oficial (estrela sobre o arco, navy de fundo)

### 1 · Navbar (`header.nav`, fixa)
- **Logo:** símbolo `#sky` (estrela + horizonte) + wordmark `SKYLIN` + `#bars` (E em 3 barras degradê)
- **Links:** Estúdio · Serviços · Processo · Trabalhos · FAQ
- **CTA:** botão sólido “Iniciar projeto”
- **Mobile:** hambúrguer → painel `.mobile` com: Estúdio, Serviços, Processo, Trabalhos, Clientes, FAQ, “Iniciar projeto →”
- **Extra:** barra de progresso de leitura (`.progress`) no rodapé da nav

### 2 · Hero (`section.hero`) — ABERTURA COM O NOME DA EMPRESA
- **Fundo:** céu estrelado (8 pontos cintilantes) + luz de horizonte `.sunrise` no pé
- **Pills:** `Aceitando projetos · 2026` · `Estúdio criativo · Guaratuba / PR — remoto para todo o Brasil`
- **Símbolo animado:** arco se desenha (1.4s) → estrela nasce (1.2s, delay .5s) → halo respira (4.4s loop)
- **H1 (nome):** `SKYLIN` + E em barras *(aria-label="Skyline")*
- **Tagline:** `O céu é o limite.` — “limite.” em degradê lumen→violeta
- **Lead:** `Estúdio criativo de marketing digital, design gráfico, branding e desenvolvimento de sites. Estratégia, criatividade e tecnologia para marcas que querem ultrapassar a linha do horizonte.`
- **Botões:** `Começar um projeto` (sólido) · `Ver trabalhos` (contorno)
- **Provas (3):** `Entregas semanais` · `Escopo e preço transparentes` · `Suporte pós-lançamento`
- **Imagem:** `estrela-cromada.png` flutuando (PNG transparente, animação 9s)

### 3 · Marquee (`.marquee`) — faixa infinita
`BRANDING · DESIGN GRÁFICO · SITES & E-COMMERCE · TRÁFEGO PAGO · SOCIAL MEDIA · MOTION · SEO · IDENTIDADE VISUAL`
(separados pela estrela de 4 pontas; pausa no hover; conteúdo duplicado via JS para loop)

### 4 · Estúdio / Manifesto (`section#estudio`)
- **Eyebrow:** `01 — O estúdio`
- **H2:** `Estratégia, criatividade e tecnologia.` (“tecnologia” em outline)
- **Tags (coluna sticky):** Direção de arte · Branding · Web · Performance · Conteúdo
- **Texto 1 (serif italic):** `Não fazemos “artes soltas”. Construímos sistemas visuais que funcionam em qualquer ponto de contato — do feed ao site, do anúncio à embalagem.`
- **Texto 2:** `Cada projeto começa por uma pergunta simples: o que essa marca precisa que as pessoas sintam, entendam e façam? A partir daí definimos território visual, hierarquia, tom de voz e os indicadores que vão provar se a comunicação está funcionando.`
- **Texto 3:** `Trabalhamos em ciclos curtos, com entregas visíveis a cada semana. Você acompanha o processo, participa das decisões e recebe arquivos organizados, manuais de marca e um site pronto para crescer junto com o negócio.`
- **Tags finais:** Futurismo sofisticado · Minimalismo expressivo · Design editorial · Geometria abstrata
- **Imagem:** `fita-cromada.png` vertical à direita (PNG transparente, some abaixo de 1100px)

### 5 · Serviços (`section#servicos`) — 6 cards
**Cabeçalho:** eyebrow `02 — Serviços` · H2 `O que a Skyline constrói com você.` · sub: `Seis frentes integradas. Contrate uma ou combine todas — a marca continua coerente do primeiro rascunho ao último anúncio.`

| # | Card | Descrição | Lista |
|---|---|---|---|
| 01 | **Branding & Identidade** | Construção de marcas com território próprio, sistema visual consistente e aplicação real no dia a dia do negócio. | Naming e posicionamento · Logotipo e sistema de marca · Paleta, tipografia e grid · Manual de identidade completo |
| 02 | **Design Gráfico** | Peças com direção de arte definida — cada publicação com uma ideia visual central, sem decoração sem função. | Design editorial e apresentações · Material impresso e embalagem · Campanhas e key visuals · Templates escaláveis |
| 03 | **Sites & E-commerce** | Experiências digitais rápidas, responsivas e otimizadas para conversão — com acabamento de estúdio, não de template. | Landing pages de alta conversão · Sites institucionais e portfólios · Lojas virtuais e integrações · Performance, SEO técnico e CMS |
| 04 | **Marketing Digital** | Tráfego pago e orgânico guiados por dado. Criativos testados, públicos segmentados e leitura clara de resultado. | Meta Ads, Google Ads e TikTok · SEO e marketing de conteúdo · Funil, CRM e automação · Relatórios de performance |
| 05 | **Social Media** | Calendário editorial, narrativa e design de feed que sustentam a marca ao longo do tempo — sem repetição vazia. | Planejamento e calendário · Arte, legenda e hashtag · Reels, carrosséis e stories · Gestão e resposta de comunidade |
| 06 | **Motion & Conteúdo** | Movimento com propósito: animações de marca, vídeos curtos e assets prontos para anúncio e redes. | Logo reveal e motion branding · Vídeos para tráfego pago · Edição e legendas dinâmicas · Banco de assets da marca |

*Cada card: número `/ 0X`, ícone de linha em SVG, spotlight que segue o cursor, tilt 3D sutil.*

### 6 · Processo (`section#processo`) — 4 etapas
**Cabeçalho:** eyebrow `03 — Processo` · H2 `Do briefing ao lançamento.` · sub: `Um método claro, com entregas semanais e critérios objetivos de aprovação. Sem mistério, sem retrabalho infinito.`

| Etapa | Título | Texto | Rótulo |
|---|---|---|---|
| 01 | Imersão | Briefing profundo, análise de mercado, auditoria da presença atual e definição de objetivos mensuráveis. | Semana 1 · Diagnóstico |
| 02 | Estratégia | Posicionamento, persona, arquitetura de mensagem e plano de canais. O território criativo nasce aqui. | Semana 2 · Direção |
| 03 | Criação | Identidade, design e desenvolvimento em ciclos curtos, com versões comparáveis e feedback estruturado. | Semanas 3–6 · Produção |
| 04 | Lançamento | Publicação, campanhas no ar, medição e otimização contínua com relatório de desempenho mensal. | Contínuo · Performance |

### 7 · Trabalhos (`section#trabalhos`) — 3 cases + comparador
**Cabeçalho:** eyebrow `04 — Trabalhos` · H2 `Projetos selecionados.` · sub: `Uma amostra de marcas que ganharam forma com a gente — identidade, site e campanha trabalhando juntos.`

**Case 1 — Aurora Café** · chips: Branding · Identidade · Site
> Reposicionamento completo de uma cafeteria de bairro para marca de origem: naming de linha, identidade, embalagem e site com pedido integrado.
Métricas: Reconhecimento **+184%** · Pedidos online **3,2×** · link: `Quero algo assim`
Arte: SVG inline (grid técnico, círculo degradê, cartão de tipografia “AURORA”, estrela azul)

**Case 2 — Nova Finanças** · chips: Web design · Desenvolvimento · SEO
> Site institucional e plataforma de conteúdo para uma consultoria financeira: design system próprio, blog escalável e migração sem perda de autoridade.
Métricas: Tráfego orgânico **+212%** · Conversão **4,8%** · link: `Ver como fazemos`
Arte: SVG inline (2 janelas de UI antes/depois do design + linha de gráfico ascendente)

**Case 3 — Maré Alta Surf House** · chips: Social media · Tráfego pago · Conteúdo
> Reposicionamento de conteúdo e campanhas de verão para uma surf house no litoral: identidade de feed, criativos de anúncio e calendário de 90 dias.
Métricas: Alcance **+430%** · ROAS **6,4×** · link: `Planejar minha campanha`
Arte: SVG inline (3 telas de celular em perspectiva com feed degradê)

**7.1 · Antes & Depois (`.ba`)** — comparador arrastável (mouse, toque e teclado)
- eyebrow `04.1 — Antes & depois` · H2 `O mesmo negócio. Outra percepção.` · sub: `Arraste para comparar a presença digital antes da Skyline e depois do redesign de marca e site.`
- **Lado ESQUERDA (antes):** SVG de site genérico feio — “Padaria Pão & Cia”, serifada, blocos cinza, anotações: *Sem hierarquia visual · Textos genéricos · Fotos desalinhadas · Paleta inconsistente · Sem chamada de ação*
- **Lado DIREITA (depois):** SVG do redesign — wordmark, título `Pão quente, marca viva.`, CTAs `Encomendar agora` / `Ver menu`, card de cardápio digital, rodapé de métricas: *+312% ENCOMENDAS · 4.9 ★ AVALIAÇÃO · 1.2s CARREGAMENTO*
- Tags `Antes` / `Depois` + alça central + dica `Arraste ←→`

### 8 · Números (`section#numeros`) — contadores animados
`120+` Projetos entregues · `48` Marcas construídas · `97%` Clientes que retornam · `5 anos` De estúdio

### 9 · Depoimentos (`section#depoimentos`) — 3 quotes (texto em Fraunces Italic)
**Cabeçalho:** eyebrow `05 — Clientes` · H2 `Quem já ganhou forma.` · sub: `Depoimentos de quem contratou branding, site e mídia com a gente — e voltou para o próximo projeto.`

1. > A Skyline entregou muito além de um logotipo. Recebemos um sistema de marca completo, com manual, templates e um site que finalmente parece com o que a gente sempre quis ser.
   — **Marina Castro**, Fundadora · Aurora Café (iniciais MC, 5 estrelas)
2. > Processo organizado, prazos cumpridos e relatório que eu realmente entendo. Em quatro meses o tráfego orgânico triplicou e o custo por lead caiu pela metade.
   — **Rafael Fontes**, Sócio · Nova Finanças (RF, 5 estrelas)
3. > Nosso feed virou vitrine. Os criativos de anúncio são os melhores que já tivemos: pararam de parecer propaganda e começaram a parecer conteúdo que as pessoas salvam.
   — **João Duarte**, Diretor · Maré Alta Surf House (JD, 5 estrelas)

### 10 · FAQ (`section#faq`) — acordeão `<details>` (7 perguntas)
**Cabeçalho:** eyebrow `06 — Dúvidas` · H2 `Perguntas frequentes.` · apoio: `Não encontrou o que procurava? Fale direto com a gente — respondemos em até 1 dia útil.` · botão `Falar com o estúdio`

1. **Quanto custa um projeto com a Skyline?** — Trabalhamos com escopo fechado por projeto e também com mensalidades de acompanhamento. Uma identidade visual parte de R$ 3.500, um site institucional de R$ 2.800 e planos de marketing digital a partir de R$ 1.500/mês. Após o briefing enviamos uma proposta detalhada, com fases, prazos e valores discriminados.
2. **Qual é o prazo médio de entrega?** — Branding leva de 3 a 5 semanas. Sites de 4 a 8 semanas, dependendo do número de páginas e integrações. Projetos completos de marca + site + campanha costumam ficar entre 8 e 12 semanas. Toda proposta traz um cronograma com marcos de aprovação.
3. **Vocês atendem empresas de outras cidades?** — Sim. Somos de Guaratuba (PR) e atendemos todo o Brasil de forma remota, com reuniões por vídeo, quadro de projeto compartilhado e entregas semanais. Para fotografia e ativações presenciais no litoral do Paraná, vamos até você.
4. **Já tenho logotipo. Preciso refazer tudo?** — Não necessariamente. Começamos por uma auditoria de marca: se o logotipo sustenta o posicionamento desejado, trabalhamos em cima dele com refinamento, sistema de aplicação e consistência. Se ele limita a marca, propomos um redesenho com transição planejada.
5. **Quais arquivos e acessos eu recebo?** — Tudo é seu: arquivos-fonte (AI, PSD, FIG), exports em todos os formatos, manual de marca em PDF, código e domínio do site, contas de anúncio e painéis de medição. Nada fica preso com o estúdio.
6. **Como funciona o pagamento?** — Projetos: 50% no início e 50% na entrega final, ou em parcelas alinhadas às fases. Mensalidades: cobrança no dia acordado, sem fidelidade obrigatória — pedimos apenas 30 dias de aviso para encerramento.
7. **Vocês dão suporte depois do lançamento?** — Sim. Todo site sai com 30 dias de suporte inclusos para ajustes e dúvidas. Depois disso, oferecemos planos de manutenção, evolução contínua e gestão de campanhas com relatório mensal.

### 11 · Contato (`section#contato`) — infos + formulário
- eyebrow `07 — Contato` · H2 `Vamos dar forma à sua ideia?`
- apoio: `Conte o que você precisa. Em até 1 dia útil retornamos com próximos passos, prazo estimado e faixa de investimento.`
- **Infos:** E-mail `ola@skyline.studio` · WhatsApp `+55 41 99999-9999` · Estúdio `Guaratuba · Paraná · Brasil` · Atendimento `Seg–Sex · 9h às 18h`
- **Formulário (campos):** Nome* · Empresa · E-mail* · WhatsApp (com máscara) · Serviço de interesse* (select: Branding & Identidade / Design Gráfico / Site ou E-commerce / Marketing Digital / Tráfego pago / Social Media / Motion & Conteúdo / Pacote completo) · Faixa de investimento (select: Até R$ 3.000 / R$ 3.000–8.000 / R$ 8.000–20.000 / Acima de R$ 20.000 / Mensalidade recorrente) · Sobre o projeto* (textarea)
- **Botão:** `Enviar pelo WhatsApp` — valida os campos, monta a mensagem e abre `wa.me`
- **Nota:** `Seus dados são usados apenas para responder ao contato. Sem spam, sem repasse.`

### 12 · CTA final (`section.finale`)
- símbolo `#sky` animado · eyebrow: `Skyline — Ideias que ganham forma`
- **H2:** `SUA MARCA ACIMA DO HORIZONTE` (“HORIZONTE” em degradê)
- apoio: `Identidade, design, site e mídia trabalhando na mesma direção — porque o céu é o limite.`
- botões: `Solicitar proposta` · `Ver portfólio`

### 13 · Footer (`footer.footer`)
- **Marca:** logo oficial + texto: `Estúdio criativo de marketing digital, design gráfico, branding e desenvolvimento de sites. Ideias que ganham forma.`
- **Social:** Instagram · LinkedIn · Behance · Dribbble (ícones SVG, `href="#"` para trocar)
- **Coluna Serviços:** Branding · Design gráfico · Sites & e-commerce · Marketing digital · Social media · Motion
- **Coluna Estúdio:** Sobre · Processo · Trabalhos · Clientes · FAQ
- **Coluna Contato:** ola@skyline.studio · +55 41 99999-9999 · Solicitar proposta · Guaratuba · PR
- **Wordmark gigante:** `SKYLIN` + barras em fade vertical + `lightline` acima
- **Rodapé:** `© 2026 Skyline Estúdio Criativo. Todos os direitos reservados.` · Política de privacidade · Termos de uso · Voltar ao topo ↑

### Overlays globais
- Cursor personalizado (ponto + anel que cresce em elementos interativos; some em touch)
- Toast de avisos (formulário/copiar) · botão “voltar ao topo” flutuante

---

## 2. INVENTÁRIO DE IMAGENS

| Imagem | Tipo | Onde entra | Como está no código |
|---|---|---|---|
| **Símbolo oficial** (estrela sobre o horizonte) | SVG vetorial `#sky` / `#skyMono` | navbar, hero, finale, favicon | sprite inline no topo do HTML (`<defs>` do guia v2) |
| **E em barras** | SVG vetorial `#bars` | wordmark (nav, hero, footer) | idem |
| **Estrela 4 pontas** | SVG `#pStar` / `#i-star` | marquee, bullets, ícones, footer | idem |
| **estrela-cromada.png** (render chrome 3D) | PNG 277×479 | hero, flutuando sob as provas | base64 no arquivo único · `img/estrela-cromada.png` na versão separada |
| **fita-cromada.png** (metal líquido) | PNG 260×599 | seção Estúdio, lateral direita | base64 · `img/fita-cromada.png` |
| **Arte case Aurora** | SVG inline | card 1 de Trabalhos | `<svg viewBox="0 0 640 440">` dentro de `.work__art` |
| **Arte case Nova** | SVG inline | card 2 de Trabalhos | idem |
| **Arte case Maré Alta** | SVG inline | card 3 de Trabalhos | idem |
| **Antes (site feio)** | SVG inline 800×450 | comparador, camada esquerda | `.ba__before` |
| **Depois (redesign)** | SVG inline 800×450 | comparador, camada direita | `.ba__after` |
| **Favicon** | data-URI SVG | aba do navegador | `<link rel="icon">` |
| **Ícones de UI** (seta, check, mail, phone, pin, sliders, redes…) | SVG sprite `#i-*` | botões, infos, social | sprite inline |

*Técnica dos renders:* PNG com fundo transparente (o preto do render original foi convertido em transparência). Ao trocar uma imagem, use um PNG já sem fundo — `mix-blend-mode` não funciona dentro dos containers com `z-index`.

---

## 3. ARQUITETURA DO CÓDIGO

### CSS (`codigo/css/styles.css`, blocos na ordem)
1. `:root` — tokens da marca (navy, blue, violet, **lumen**, white, linhas, fontes, easing `cubic-bezier(.22,1,.36,1)`)
2. Reset / base / scrollbar / fundo global (grid técnico, orbes, grão, vinheta)
3. Tipografia (`.eyebrow`, `.grad`, `.outline`, `.mono`)
4. Botões (`.btn`, preenchimento que sobe, `.magnetic`)
5. Navbar + menu mobile + progresso
6. Hero (v2: `.wm`, `.tagline`, `.hero__sym` + `arcIn/starIn/breathe`, `.stars`, `.sunrise`, `.hero__trust`, `.chrome-star`)
7. Marquee · Manifesto · Serviços (spotlight/tilt) · Processo · Trabalhos · `.ba` (comparador) · Stats · Quotes · FAQ · Contato/form · Finale · Footer
8. **Marca v2** (wordmark, tagline, luz, chrome, Fraunces italic, gradiente com lumen)
9. Cursor/toast/topo · Reveal (`.rv`) · Responsivo (1080/900/640) · `prefers-reduced-motion`

### JS (`codigo/js/script.js`, módulos na ordem)
1. Ano dinâmico · 2. Navbar stuck + barra de progresso + voltar ao topo · 3. Menu mobile · 4. Reveal on scroll (IntersectionObserver) · 5. Contadores animados · 6. Duplicação do marquee · 7. Spotlight nos cards · 8. Tilt 3D · 9. Botões magnéticos · 10. Cursor personalizado · 11. Comparador antes/depois (pointer + teclado, ARIA slider) · 12. Máscara de telefone · 13. Toast · 14. Formulário → valida → monta mensagem → abre WhatsApp (`var PHONE`) · 15. Scroll suave com offset · 16. Destaque da seção ativa na nav

---

## 4. ONDE EDITAR CADA COISA (ataho)

| Querer mudar… | Abrir… | Procurar por… |
|---|---|---|
| Número do WhatsApp | `js/script.js` (ou fim do `index.html`) | `var PHONE = "5541999999999"` |
| E-mail / telefone visíveis | HTML seção `#contato` + footer | `ola@skyline.studio` |
| Textos de hero/seções | HTML (ou `codigo/index.html`) | o próprio texto — está tudo em português claro |
| Cases e métricas | HTML seção `#trabalhos` | `<article class="work` |
| Preços do FAQ | HTML seção `#faq` | primeira `<details>` |
| Cores da marca | CSS `:root` | `--blue`, `--violet`, `--lumen` |
| Renders chrome | `img/` (versão separada) ou base64 (único) | `estrela-cromada.png` |
| Logo | sprite `<defs>` no topo do HTML | `id="sky"`, `id="bars"` |
