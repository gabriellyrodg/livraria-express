# Ideias de Design – Livraria Express

## Abordagem 1 – Editorial Clássico com Toque Contemporâneo

<response>
<text>
**Design Movement:** Editorial Tipográfico (inspirado em revistas literárias e catálogos de livrarias independentes)

**Core Principles:**
- Tipografia como elemento visual dominante — títulos grandes e expressivos
- Hierarquia clara entre conteúdo editorial e comercial
- Contraste entre áreas de descanso visual e zonas de alta densidade de produto
- Autenticidade literária: textura de papel, tons quentes

**Color Philosophy:**
- Fundo creme/off-white (#FAF7F2) evocando papel envelhecido
- Marrom escuro (#2C1810) como cor principal — remetendo a lombadas de livros
- Âmbar/dourado (#D4A017) como acento para CTAs e destaques
- Vermelho tijolo (#C0392B) para promoções e urgência

**Layout Paradigm:**
- Assimétrico: coluna editorial larga à esquerda, sidebar de produtos à direita
- Banner principal em proporção cinematográfica (16:5)
- Grid de produtos com variação de tamanho (destaque para bestsellers)

**Signature Elements:**
- Linhas finas horizontais separando seções (estilo jornal literário)
- Número de página decorativo em seções
- Citações literárias como elementos de fundo em seções especiais

**Interaction Philosophy:**
- Hover em cards: elevação suave com sombra quente
- Transições de página com fade editorial
- Cursor customizado com ícone de livro

**Animation:**
- Entrada de cards com slide-up sutil (200ms, ease-out)
- Hover em botões: preenchimento de cor da borda para dentro
- Banner com transição de slides suave (cross-fade 800ms)

**Typography System:**
- Display: Playfair Display (serif) — títulos e destaques
- Body: Source Serif 4 — textos corridos e descrições
- UI: DM Sans — preços, botões, navegação
</text>
<probability>0.08</probability>
</response>

---

## Abordagem 2 – Marketplace Moderno com Identidade Forte

<response>
<text>
**Design Movement:** Flat Design 3.0 com influências de Material You — limpo, funcional, com personalidade de marca forte

**Core Principles:**
- Eficiência visual: o usuário encontra o que precisa em 3 segundos
- Identidade de cor consistente e memorável
- Cards como unidade fundamental de informação
- Micro-interações que recompensam a exploração

**Color Philosophy:**
- Azul-marinho profundo (#0F2A4A) como cor primária — transmite confiança e seriedade
- Laranja vibrante (#FF6B35) como acento — energia, chamada para ação
- Cinza claro (#F4F6F9) como fundo — neutro, não cansa
- Branco puro para cards — destaca o conteúdo

**Layout Paradigm:**
- Top navigation fixa com busca centralizada (padrão marketplace)
- Hero section com grid assimétrico: texto à esquerda, imagem de livros à direita
- Grid de produtos 4 colunas desktop / 2 mobile com cards uniformes

**Signature Elements:**
- Badge de desconto em formato de etiqueta diagonal
- Barra de progresso de avaliação (ao invés de estrelas simples)
- Gradiente sutil no header (marinho para azul médio)

**Interaction Philosophy:**
- Feedback imediato ao adicionar ao carrinho (animação de voo para ícone)
- Filtros com atualização em tempo real sem reload
- Skeleton loading em cards

**Animation:**
- Stagger animation na entrada de produtos (50ms entre cada card)
- Botão "Adicionar ao carrinho": pulse + contador incrementa
- Scroll reveal nas seções de vantagens

**Typography System:**
- Display: Space Grotesk (sans-serif geométrico) — títulos e marca
- Body: Inter — textos gerais
- Preços: Roboto Mono — destaca valores numéricos
</text>
<probability>0.07</probability>
</response>

---

## Abordagem 3 – Livraria Boutique com Estética Artesanal

<response>
<text>
**Design Movement:** Craft & Warmth — inspirado em livrarias independentes, cafés literários e design escandinavo aplicado ao comércio

**Core Principles:**
- Calor humano: cada elemento deve parecer escolhido com cuidado
- Espaço generoso: o livro respira, não sufoca
- Narrativa visual: o site conta uma história antes de vender
- Textura e profundidade sem exagero

**Color Philosophy:**
- Verde musgo (#3D5A47) como cor primária — natureza, sabedoria, calma
- Bege quente (#EDE8DF) como fundo — acolhedor, não agressivo
- Terracota (#C4714A) como acento — humanidade, artesanal
- Carvão (#1E1E1E) para textos — legibilidade máxima

**Layout Paradigm:**
- Layout editorial com seções de largura variável (full-bleed alternado com container)
- Banner principal com texto sobreposto em diagonal suave
- Produtos em grid masonry (alturas variadas por destaque)

**Signature Elements:**
- Molduras de livro abertas como elementos decorativos
- Textura de papel sutil no fundo de seções alternadas
- Ícones desenhados à mão (estilo outline irregular)

**Interaction Philosophy:**
- Hover em livros: virar a capa levemente (perspectiva 3D)
- Navegação com indicador de posição animado
- Carrinho com drawer lateral elegante

**Animation:**
- Parallax suave no banner principal
- Cards de produto com rotação 3D no hover (15deg, perspective 800px)
- Seção de vantagens com ícones que animam ao entrar na viewport

**Typography System:**
- Display: Cormorant Garamond (serif elegante) — títulos principais
- Sub-títulos: Lora (serif legível) — seções e cards
- UI/Preços: Nunito — amigável, arredondado
</text>
<probability>0.09</probability>
</response>

---

## Decisão Final

**Abordagem escolhida: Abordagem 2 – Marketplace Moderno com Identidade Forte**

Justificativa: Alinha-se melhor com o objetivo de e-commerce funcional inspirado em grandes marketplaces (como Amazon), com foco em conversão e experiência de compra. A paleta azul-marinho + laranja cria identidade forte e memorável, enquanto o layout de marketplace garante familiaridade ao usuário.
