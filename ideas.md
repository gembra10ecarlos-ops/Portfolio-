# Portfólio João Igor — Brainstorm de Design

## Três Abordagens Estilísticas

### 1. Editorial Minimalista
**Very Brief Intro:** Layout assimétrico inspirado em revistas de design, com tipografia grande e ousada, muito espaço em branco e uma paleta restrita de preto, branco e um tom de destaque quente (terracota ou âmbar). Transmite sofisticação e maturidade.
**Probability:** 0.07

### 2. Brutalista Digital
**Very Brief Intro:** Design cru e direto, com bordas nítidas, tipografia monospace, cores vibrantes contrastantes e elementos que "saltam" na tela. Comunica criatividade e coragem.
**Probability:** 0.04

### 3. Glassmorphism Escuro
**Very Brief Intro:** Fundo escuro com elementos em glassmorphism (vidro fosco), gradientes sutis azul-índigo, efeitos de blur e profundidade. Sensação premium e tecnológica.
**Probability:** 0.06

---

## Abordagem Selecionada: Editorial Minimalista

### Design Movement
Inspirado no design editorial suíço e no minimalismo japonês (Ma). Foco em hierarquia tipográfica clara, espaços generosos e uma paleta quase monocromática com um único ponto de cor.

### Core Principles
1. **Tipografia como protagonista** — tamanhos grandes e contrastes de peso criam a estrutura visual
2. **Espaço como elemento ativo** — o whitespace conta a história tanto quanto o conteúdo
3. **Assimetria intencional** — layout fora do centro que guia o olhar de forma natural
4. **Um ponto de cor, máximo** — preto, branco e um tom quente de destaque (terracota #C2693F)

### Color Philosophy
- **Preto profundo** (#1A1A1A) para textos principais — autoridade e legibilidade
- **Branco puro** (#FAFAF8) para fundos — limpeza e respiro
- **Terracota** (#C2693F) como cor de destaque — calor humano, energia criativa
- **Cinza quente** (#8A8178) para textos secundários — suavidade e elegância

### Layout Paradigm
- Hero: nome à esquerda (tipografia grande), foto à direita (recorte circular ou orgânico)
- Seções com alternância de alinhamento (esquerda/direita)
- Grid de 12 colunas com margens amplas
- Navegação fixa no topo com links elegantes

### Signature Elements
1. **Tipografia display gigante** no nome (120px+ em desktop)
2. **Botão "Ver Mais"** com animação de underline que se expande
3. **Linhas divisórias finas** que separam seções com elegância

### Interaction Philosophy
Interações sutis e refinadas: hover suave, transições de opacidade e translateY, scroll reveals discretos. Nada excessivo — cada movimento deve parecer natural e intencional.

### Animation
- Entrada de elementos com fade-in + translateY(20px) → 0
- Duração: 500-700ms com ease-out
- Stagger de 80ms entre elementos
- Hover em botões: underline expande da esquerda para direita
- Scroll reveal com IntersectionObserver

### Typography System
- **Display/Headings:** Space Grotesk (700-800 weight) — geométrica, moderna, arrojada
- **Body:** Inter (400-500 weight) — legibilidade perfeita
- Hierarquia: H1 96px → H2 48px → H3 32px → Body 18px → Small 14px

### Brand Essence
**Portfólio de um profissional criativo que valoriza clareza, elegância e funcionalidade — sem excessos.**
Adjetivos: Sofisticado, Direto, Elegante

### Brand Voice
Headlines e CTAs soam confiantes e diretos, sem floreios:
- "Construindo experiências que fazem a diferença"
- "Ver o que eu crio →"

### Wordmark & Logo
Um monograma "JI" estilizado em Space Grotesk bold, com um ponto terracota como marca registrada. Usado no canto superior esquerdo da navegação.

### Signature Brand Color
**Terracota #C2693F** — um tom quente que contrasta com o preto/branco e transmite criatividade e autenticidade.

## Style Decisions
- O botão "Ver Mais" sempre terá uma seta → que anima ao hover
- Transições entre páginas com fade sutil (não slide)
- Foto do João Igor terá tratamento em preto e branco com borda terracota sutil
