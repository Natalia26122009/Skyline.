# SKYLINE ✦ — site oficial do estúdio

> **Skyline — O céu é o limite.**
> Estúdio criativo de marketing digital, design gráfico, branding e desenvolvimento de sites.

Landing page de página única construída sobre o **guia de identidade visual v2** da marca:
navy profundo `#0A0B2A`, azul elétrico `#3E6BFF`, violeta `#9B87F5`, lumen `#7FB0FF`,
logo *estrela sobre a linha do horizonte* com o **E em barras**, tipografia
Montserrat / Space Mono / Fraunces Italic e renders *chrome / liquid glass*.

---

## ▶ Rodar localmente

Não há build nem dependências — é HTML/CSS/JS puro.

```bash
# opção 1: abrir direto no navegador
open index.html            # macOS
xdg-open index.html        # Linux

# opção 2: servidor local
python3 -m http.server 8080
# → http://localhost:8080
```

## 📁 Estrutura

```
.
├── index.html        ← site (estrutura + textos; puxa css/, js/ e img/)
├── css/styles.css    ← todo o estilo (tokens da marca no :root)
├── js/script.js      ← todas as interações (reveal, comparador, form → WhatsApp…)
├── img/
│   ├── hero-ceu.jpg          ← fundo do hero (céu estrelado e prédios)
│   ├── aurora-cafe.jpg       ← prancha de identidade do case Aurora Café (Trabalhos)
│   ├── nova-financas.jpg     ← apresentação da marca do case Nova Finanças (Trabalhos)
│   ├── mare-alta.jpg         ← foto do site do case Maré Alta Surf House (Trabalhos)
│   ├── antes.jpg             ← comparador antes/depois (lado esquerdo)
│   ├── depois.jpg            ← comparador antes/depois (lado direito)
│   ├── estrela-cromada.png   ← render chrome 3D (não usado no momento)
│   └── fita-cromada.png      ← metal líquido (seção Estúdio)
├── standalone.html   ← VERSÃO ARQUIVO ÚNICO: tudo embutido (CSS, JS, imagens em base64)
├── ESTRUTURA.md      ← mapa completo: seções, textos, imagens e arquitetura do código
└── .gitignore
```

> Quer hospedar sem pasta nenhuma? Suba só o `standalone.html` (renomeie para `index.html`) — ele funciona sozinho.

## 🌐 Publicar no GitHub Pages (2 min)

1. No repositório, abra **Settings → Pages**.
2. Em *Build and deployment*, escolha **Source: Deploy from a branch**.
3. Branch: `main` · Folder: `/ (root)` → **Save**.
4. Em ~1 minuto o site estará em `https://SEU-USUARIO.github.io/NOME-DO-REPO/`.

## ✏️ Personalizar antes de ir pro ar

| O quê | Onde |
|---|---|
| Número do WhatsApp do formulário | `js/script.js` → `var PHONE = "5541999999999"` |
| E-mail e telefone visíveis | `index.html` → seção `#contato` e footer |
| Instagram | `index.html` → bloco `.socials` (troque o `href="#"` pelo link do perfil) |
| Cases e depoimentos | `index.html` → seções `#trabalhos` e `#depoimentos` |
| Fundo do hero (céu e prédios) | troque `img/hero-ceu.jpg` (mesmo nome, deitada 1600×900). O `standalone.html` leva uma cópia embutida e não muda sozinho |
| Imagens do antes e depois | troque `img/antes.jpg` e `img/depois.jpg` (mesmo nome, 1600×900). O `standalone.html` leva uma cópia embutida e não muda sozinho |
| Preços do FAQ | `index.html` → primeira `<details>` de `#faq` |
| Cores / easing / fontes | `css/styles.css` → bloco `:root` |
| Depois de mudar o CSS ou o JS | aumente o número em `?v=N` no `index.html`, para quem já visitou o site receber a versão nova |
| Logo (estrela + arco + barras) | `index.html` → sprite `<defs>` no topo (`#sky`, `#bars`) |

## 🧩 Seções da página

Navbar · Hero (nome da marca + tagline) · Marquee · Estúdio/Manifesto · 5 Serviços ·
Processo em 4 etapas · 3 Cases + comparador **antes/depois** arrastável ·
Depoimentos · FAQ · Contato (formulário → WhatsApp) · CTA final · Footer com wordmark gigante.

## ♿ Performance & acessibilidade

Zero frameworks, zero chamadas de runtime (fontes via Google Fonts com fallback de sistema),
SVG vetorial no lugar de imagens sempre que possível, `prefers-reduced-motion` respeitado,
foco visível, HTML semântico com ARIA e contraste AA nos textos.

---

© 2026 Skyline Estúdio Criativo — Guaratuba · Paraná · Brasil
