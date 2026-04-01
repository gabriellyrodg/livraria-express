// ============================================================
// LIVRARIA EXPRESS — Dados fictícios de livros e categorias
// ============================================================

export interface Book {
  id: number;
  title: string;
  author: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  category: string;
  cover: string;
  description: string;
  badge?: 'promo' | 'novo' | 'bestseller';
  tags: string[];
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  count: number;
}

export const categories: Category[] = [
  { id: 'romance', name: 'Romance', icon: '💕', count: 142 },
  { id: 'ficcao', name: 'Ficção', icon: '🚀', count: 98 },
  { id: 'fantasia', name: 'Fantasia', icon: '🧙', count: 76 },
  { id: 'terror', name: 'Terror', icon: '👻', count: 54 },
  { id: 'desenvolvimento', name: 'Desenvolvimento Pessoal', icon: '🌱', count: 115 },
  { id: 'academicos', name: 'Acadêmicos', icon: '🎓', count: 203 },
];

// Covers usando Unsplash com temas de livros
const covers = {
  romance1: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=300&h=420&fit=crop',
  romance2: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=300&h=420&fit=crop',
  ficcao1: 'https://images.unsplash.com/photo-1495640388908-05fa85288e61?w=300&h=420&fit=crop',
  ficcao2: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=300&h=420&fit=crop',
  fantasia1: 'https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=300&h=420&fit=crop',
  fantasia2: 'https://images.unsplash.com/photo-1506880018603-83d5b814b5a6?w=300&h=420&fit=crop',
  terror1: 'https://images.unsplash.com/photo-1509021436665-8f07dbf5bf1d?w=300&h=420&fit=crop',
  terror2: 'https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=300&h=420&fit=crop',
  dev1: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=300&h=420&fit=crop',
  dev2: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=300&h=420&fit=crop',
  acad1: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=300&h=420&fit=crop',
  acad2: 'https://images.unsplash.com/photo-1491841573634-28140fc7ced7?w=300&h=420&fit=crop',
};

export const books: Book[] = [
  // Romance
  {
    id: 1,
    title: 'O Amor nas Entrelinhas',
    author: 'Ana Clara Mendes',
    price: 34.90,
    originalPrice: 49.90,
    rating: 4.8,
    reviewCount: 312,
    category: 'romance',
    cover: covers.romance1,
    description: 'Uma história emocionante sobre dois escritores que se apaixonam através de cartas anônimas trocadas numa livraria antiga de Lisboa. Com prosa poética e personagens inesquecíveis, este romance vai te fazer acreditar no poder das palavras e do amor.',
    badge: 'promo',
    tags: ['romance', 'contemporâneo', 'portugal'],
  },
  {
    id: 2,
    title: 'Quando o Coração Fala',
    author: 'Beatriz Oliveira',
    price: 29.90,
    rating: 4.5,
    reviewCount: 187,
    category: 'romance',
    cover: covers.romance2,
    description: 'Uma jornada de autodescoberta e amor em meio às paisagens deslumbrantes do interior do Brasil. A protagonista encontra mais do que esperava quando decide passar o verão na fazenda da avó.',
    badge: 'bestseller',
    tags: ['romance', 'brasil', 'autodescoberta'],
  },

  // Ficção
  {
    id: 3,
    title: 'Além das Estrelas',
    author: 'Carlos Eduardo Lima',
    price: 42.90,
    originalPrice: 55.00,
    rating: 4.9,
    reviewCount: 524,
    category: 'ficcao',
    cover: covers.ficcao1,
    description: 'Em 2157, a humanidade descobre que não está sozinha no universo. Uma missão espacial de alto risco reúne os melhores cientistas do planeta numa corrida contra o tempo para estabelecer contato com uma civilização alienígena que pode mudar tudo.',
    badge: 'promo',
    tags: ['ficção científica', 'espaço', 'futuro'],
  },
  {
    id: 4,
    title: 'A Última Memória',
    author: 'Fernanda Costa',
    price: 38.50,
    rating: 4.6,
    reviewCount: 298,
    category: 'ficcao',
    cover: covers.ficcao2,
    description: 'Um thriller psicológico ambientado numa cidade onde as memórias podem ser compradas e vendidas. Quando a protagonista descobre que suas memórias foram roubadas, ela precisa reconstruir sua identidade antes que seja tarde demais.',
    badge: 'novo',
    tags: ['thriller', 'distopia', 'memória'],
  },

  // Fantasia
  {
    id: 5,
    title: 'O Reino das Sombras',
    author: 'Rafael Monteiro',
    price: 45.90,
    originalPrice: 59.90,
    rating: 4.7,
    reviewCount: 441,
    category: 'fantasia',
    cover: covers.fantasia1,
    description: 'Uma épica saga de fantasia que se passa num mundo onde a magia está se extinguindo. O jovem herdeiro de uma linhagem de magos precisa encontrar os cinco artefatos lendários antes que as trevas consumam o reino.',
    badge: 'bestseller',
    tags: ['fantasia épica', 'magia', 'aventura'],
  },
  {
    id: 6,
    title: 'Filha das Tempestades',
    author: 'Juliana Ramos',
    price: 39.90,
    rating: 4.4,
    reviewCount: 156,
    category: 'fantasia',
    cover: covers.fantasia2,
    description: 'Uma jovem com o poder de controlar o clima descobre que é a última descendente de uma raça de elementais. Perseguida por forças sombrias, ela precisa dominar seus poderes antes que o mundo seja destruído.',
    badge: 'novo',
    tags: ['fantasia', 'poderes', 'aventura'],
  },

  // Terror
  {
    id: 7,
    title: 'A Casa do Fim da Rua',
    author: 'Marcos Alves',
    price: 32.90,
    originalPrice: 42.00,
    rating: 4.3,
    reviewCount: 203,
    category: 'terror',
    cover: covers.terror1,
    description: 'Uma família se muda para uma casa vitoriana aparentemente perfeita. Mas quando as paredes começam a sussurrar e os espelhos mostram reflexos que não deveriam existir, eles percebem que a casa tem segredos que não querem ser revelados.',
    badge: 'promo',
    tags: ['terror', 'casa assombrada', 'sobrenatural'],
  },
  {
    id: 8,
    title: 'Pesadelos Reais',
    author: 'Patrícia Souza',
    price: 28.90,
    rating: 4.1,
    reviewCount: 89,
    category: 'terror',
    cover: covers.terror2,
    description: 'Uma coleção de contos de terror psicológico que exploram os medos mais profundos da mente humana. Cada história é baseada em fobias reais, tornando o medo ainda mais visceral e perturbador.',
    tags: ['terror', 'contos', 'psicológico'],
  },

  // Desenvolvimento Pessoal
  {
    id: 9,
    title: 'Hábitos que Transformam',
    author: 'Dr. Paulo Henrique',
    price: 36.90,
    originalPrice: 48.00,
    rating: 4.8,
    reviewCount: 892,
    category: 'desenvolvimento',
    cover: covers.dev1,
    description: 'Um guia prático e científico para criar hábitos duradouros que transformam sua vida. Com base em neurociência e psicologia comportamental, o autor apresenta um método de 21 dias para reprogramar sua mente e alcançar seus objetivos.',
    badge: 'bestseller',
    tags: ['hábitos', 'produtividade', 'autoajuda'],
  },
  {
    id: 10,
    title: 'A Mente Sem Limites',
    author: 'Camila Ferreira',
    price: 31.90,
    rating: 4.6,
    reviewCount: 445,
    category: 'desenvolvimento',
    cover: covers.dev2,
    description: 'Descubra como desbloquear todo o potencial da sua mente através de técnicas de meditação, mindfulness e neuroplasticidade. Um livro que vai mudar a forma como você pensa sobre seus próprios limites.',
    badge: 'novo',
    tags: ['mindfulness', 'mente', 'potencial'],
  },

  // Acadêmicos
  {
    id: 11,
    title: 'Fundamentos de Programação',
    author: 'Prof. Roberto Nunes',
    price: 89.90,
    originalPrice: 120.00,
    rating: 4.5,
    reviewCount: 234,
    category: 'academicos',
    cover: covers.acad1,
    description: 'O guia completo para iniciantes em programação. Aborda os fundamentos de lógica de programação, algoritmos e estruturas de dados com exemplos práticos em Python. Ideal para estudantes de ciência da computação e engenharia.',
    badge: 'promo',
    tags: ['programação', 'python', 'algoritmos'],
  },
  {
    id: 12,
    title: 'Cálculo Diferencial e Integral',
    author: 'Dra. Mariana Pinto',
    price: 95.00,
    rating: 4.3,
    reviewCount: 178,
    category: 'academicos',
    cover: covers.acad2,
    description: 'Uma abordagem moderna e didática do cálculo, com mais de 500 exercícios resolvidos e aplicações práticas em física, engenharia e economia. O livro mais completo para estudantes de exatas.',
    tags: ['matemática', 'cálculo', 'engenharia'],
  },
];

export const bannerSlides = [
  {
    id: 1,
    title: 'Descubra Novos Mundos',
    subtitle: 'Mais de 10.000 títulos com entrega em todo o Brasil',
    cta: 'Explorar Catálogo',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663501078448/XESkrSKbyuakJErbZD2j3x/hero-banner-KzQxtgaQwFXcJmVyDAcJCb.webp',
    badge: 'Frete Grátis acima de R$ 99',
  },
  {
    id: 2,
    title: 'Promoções Imperdíveis',
    subtitle: 'Até 40% de desconto nos títulos mais vendidos',
    cta: 'Ver Ofertas',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663501078448/XESkrSKbyuakJErbZD2j3x/banner-promo-gumDgXwQrqYRVxLwhymeTE.webp',
    badge: 'Oferta por tempo limitado',
  },
  {
    id: 3,
    title: 'Lançamentos da Semana',
    subtitle: 'Os títulos mais esperados chegaram na Livraria Express',
    cta: 'Ver Lançamentos',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663501078448/XESkrSKbyuakJErbZD2j3x/banner-lancamentos-YPaCHzfHYDoqtnWevBRQJz.webp',
    badge: 'Novidades toda semana',
  },
];

export const advantages = [
  {
    icon: '📦',
    title: 'Entrega Rápida',
    description: 'Receba seus livros no conforto da sua casa em até 3 dias úteis.',
  },
  {
    icon: '💰',
    title: 'Preços Acessíveis',
    description: 'Promoções e descontos exclusivos para você economizar mais.',
  },
  {
    icon: '📚',
    title: 'Grande Variedade',
    description: 'Mais de 10.000 títulos em diversos gêneros e autores.',
  },
  {
    icon: '🔎',
    title: 'Fácil de Encontrar',
    description: 'Busca inteligente para encontrar rapidamente qualquer livro.',
  },
  {
    icon: '🛒',
    title: 'Compra Prática',
    description: 'Processo simples e rápido de finalização de compra.',
  },
  {
    icon: '⭐',
    title: 'Avaliações Reais',
    description: 'Veja opiniões de outros leitores antes de comprar.',
  },
];
