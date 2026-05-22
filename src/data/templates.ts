import { Store } from '../types';

export const THEME_PRESETS = {
  moda: {
    primaryColor: '#D97706', // Gold Amber
    secondaryColor: '#1E1B4B', // Navy
    backgroundColor: '#0F172A', // Slate 900
    textColor: '#F8FAFC', // Slate 50
    fontFamily: 'font-sans' as const,
    themeType: 'moda' as const,
    glassmorphism: true,
  },
  perfumes: {
    primaryColor: '#B45309', // Dark amber
    secondaryColor: '#1F2937', // Charcoal gray
    backgroundColor: '#030712', // Black 950
    textColor: '#F9FAFB',
    fontFamily: 'font-sans' as const,
    themeType: 'perfumes' as const,
    glassmorphism: true,
  },
  eletronicos: {
    primaryColor: '#0EA5E9', // Sky Cyan
    secondaryColor: '#0F172A',
    backgroundColor: '#020617', // Slate 950
    textColor: '#F1F5F9',
    fontFamily: 'font-mono' as const,
    themeType: 'eletronicos' as const,
    glassmorphism: false,
  },
  comida: {
    primaryColor: '#EF4444', // Red
    secondaryColor: '#78350F', // Warm brown
    backgroundColor: '#FFFBEB', // Light amber
    textColor: '#1E1B4B',
    fontFamily: 'font-sans' as const,
    themeType: 'comida' as const,
    glassmorphism: false,
  },
  cosmeticos: {
    primaryColor: '#EC4899', // Pink
    secondaryColor: '#4C1D95', // Deep purple
    backgroundColor: '#FAF5FF',
    textColor: '#1E1B4B',
    fontFamily: 'font-sans' as const,
    themeType: 'cosmeticos' as const,
    glassmorphism: true,
  },
  streetwear: {
    primaryColor: '#F59E0B', // Yellow Gold
    secondaryColor: '#111827',
    backgroundColor: '#0B0F19',
    textColor: '#F9FAFB',
    fontFamily: 'font-mono' as const,
    themeType: 'streetwear' as const,
    glassmorphism: true,
  },
  afroluxury: {
    primaryColor: '#EAB308', // Shiny Gold
    secondaryColor: '#451A03', // Deep clay brown
    backgroundColor: '#0C0A09', // Warm dark stone
    textColor: '#FAFAF9',
    fontFamily: 'font-sans' as const,
    themeType: 'afroluxury' as const,
    glassmorphism: true,
  }
};

export const DEMO_STORES: Record<string, Store> = {
  'afro-luxury': {
    id: 'demo-afro-luxury',
    slug: 'king-samakaka',
    name: 'Kilandu Afro Luxury',
    description: 'Estilismo moderno inspirado no legado e no prestígio de Angola. Costura sob medida e pronto-a-vestir utilizando os tecidos de Samakaka mais nobres da província do Huambo.',
    tagline: 'Onde a Tradição Encontra a Alta Costura',
    whatsappNumber: '+244923000000',
    logoUrl: '👑',
    bannerUrl: 'https://images.unsplash.com/photo-1547826039-bfc35e0f1ea8?auto=format&fit=crop&w=1200&q=80',
    theme: THEME_PRESETS.afroluxury,
    isPremium: true,
    customDomain: 'www.kilanduluxury.ao',
    createdAt: '2026-05-20T00:00:00.000Z',
    ownerId: 'demo-user',
    products: [
      {
        id: 'al-1',
        name: 'Blazer Executivo Samakaka Gold',
        description: 'Blazer premium com lapelas em padrão Samakaka dourado e detalhes de botões manufaturados. Perfeito para casamentos, gala e reuniões executivas de prestígio.',
        price: 95000,
        category: 'Masculino',
        imageUrl: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=500&q=80',
        isPromo: true,
        promoPrice: 85000,
      },
      {
        id: 'al-2',
        name: 'Vestido Império Africano Rainha',
        description: 'Vestido de noite longo drapeado, com cinto de veludo e mangas expansivas inspiradas nas rainhas do Ndongo. 100% algodão premium e seda pura.',
        price: 130000,
        category: 'Feminino',
        imageUrl: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=500&q=80',
        isPromo: false,
      },
      {
        id: 'al-3',
        name: 'Chapéu Nobre Fedora Samakaka',
        description: 'Chapéu Fedora de feltro preto imperial, com faixa personalizada tecida à mão no Bengo. Estilo inconfundível.',
        price: 35000,
        category: 'Acessórios',
        imageUrl: 'https://images.unsplash.com/photo-1514327605112-b887c0e61c0a?auto=format&fit=crop&w=500&q=80',
        isPromo: false,
      },
      {
        id: 'al-4',
        name: 'Écharpe Imperial de Angola',
        description: 'Écharpe luxuosa drapeada de Samakaka com fios de ouro entrelaçados. Um presente de herança único.',
        price: 22000,
        category: 'Acessórios',
        imageUrl: 'https://images.unsplash.com/photo-1584030373081-f37b7bb4fa8e?auto=format&fit=crop&w=500&q=80',
        isPromo: true,
        promoPrice: 18000,
      }
    ]
  },
  perfumes: {
    id: 'demo-perfumes',
    slug: 'essencias-luanda',
    name: 'Essências de Luanda',
    description: 'Fragrâncias importadas premium e essências artesanais inspiradas no calor e na elegância da Ilha de Luanda. O seu aroma de sofisticação e auto-estima.',
    tagline: 'Marque a Sua Presença Onde Quer Que Vá',
    whatsappNumber: '+244923111111',
    logoUrl: '✨',
    bannerUrl: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=1200&q=80',
    theme: THEME_PRESETS.perfumes,
    isPremium: false,
    createdAt: '2026-05-20T00:00:00.000Z',
    ownerId: 'demo-user-2',
    products: [
      {
        id: 'p-1',
        name: 'Ouro Negro Eau de Parfum',
        description: 'Uma fragrância masculina intensa, com notas amadeiradas de cedro, couro de Cabinda e baunilha africana. Feito para homens decididos.',
        price: 48000,
        category: 'Masculino',
        imageUrl: 'https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=500&q=80',
        isPromo: false,
      },
      {
        id: 'p-2',
        name: 'Pôr-do-Sol na Barra',
        description: 'Nota floral e cítrica super refrescante com toques de jasmim e sândalo. Inspira frescura e os finais de tarde inesquecíveis da baía de Luanda.',
        price: 42000,
        category: 'Feminino',
        imageUrl: 'https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&w=500&q=80',
        isPromo: true,
        promoPrice: 38000,
      },
      {
        id: 'p-3',
        name: 'Essência Pure Musk Angola',
        description: 'Musk puro concentrado de alta durabilidade na pele (até 24 horas). Delicadamente sensual, ideal para noites especiais.',
        price: 55000,
        category: 'Unissexo',
        imageUrl: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=500&q=80',
        isPromo: false,
      }
    ]
  },
  streetwear: {
    id: 'demo-streetwear',
    slug: 'marginal-shop',
    name: 'Marginal Streetwear',
    description: 'Cultura urbana e moda desportiva inspirada nas ruas cheias de energia de Luanda. Estilo oversized, cortes geométricos e tecidos desestruturados.',
    tagline: 'O Ritmo Das Ruas de Luanda No Seu Estilo',
    whatsappNumber: '+244933222222',
    logoUrl: '🛹',
    bannerUrl: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=1200&q=80',
    theme: THEME_PRESETS.streetwear,
    isPremium: true,
    customDomain: 'www.marginalstreet.ao',
    createdAt: '2026-05-20T00:00:00.000Z',
    ownerId: 'demo-user-3',
    products: [
      {
        id: 's-1',
        name: 'Hoodie Oversized Luanda 2026',
        description: 'Blusão oversized de grafite cru com serigrafia artesanal refletora no peito "LUANDA CAPITAL DO SEMBA". Moletom térmico super premium.',
        price: 32000,
        category: 'Camisolas',
        imageUrl: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=500&q=80',
        isPromo: true,
        promoPrice: 28000,
      },
      {
        id: 's-2',
        name: 'T-Shirt Kwanza Neon Graphic',
        description: 'T-shirt de corte boxy pesada com o grafismo holográfico de uma moeda de Kwanza desconstruída em cores neon néon futuristas.',
        price: 18000,
        category: 'Camisetas',
        imageUrl: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=500&q=80',
        isPromo: false,
      },
      {
        id: 's-3',
        name: 'Boné Camionista Banda Gold',
        description: 'Boné com aba curvada clássica, fita de ajuste dourada e bordado da palavra "A BANDA" em relevo de luxo.',
        price: 12500,
        category: 'Acessórios',
        imageUrl: 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=500&q=80',
        isPromo: false,
      }
    ]
  }
};

export const GET_AUTOGEN_STORE = (name: string, type: string, productsInput: string): Store => {
  // Generates store defaults as fallback if AI is slow or is off-line
  const cleanName = name || 'Minha Loja KZ';
  const slug = cleanName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
  const presetKey = (Object.keys(THEME_PRESETS).includes(type) ? type : 'afroluxury') as keyof typeof THEME_PRESETS;
  const theme = THEME_PRESETS[presetKey] || THEME_PRESETS.afroluxury;
  
  // Custom smart sample parser for local generation
  const productSamples = productsInput ? productsInput.split(',').map((p, index) => {
    const pName = p.trim();
    let price = 15000 + (index * 7500);
    let img = 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=500&q=80'; // default shoe
    
    // contextual images
    if (type.includes('moda') || type.includes('luxury') || type.includes('streetwear')) {
      img = index % 2 === 0 
        ? 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=500&q=80' // t-shirt
        : 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=500&q=80'; // jacket
    } else if (type.includes('perfumes')) {
      img = 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=500&q=80';
    } else if (type.includes('eletronicos')) {
      img = 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=500&q=80'; // headphones
    } else if (type.includes('comida')) {
      img = 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=500&q=80'; // pizza/food
    } else if (type.includes('cosmeticos')) {
      img = 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=500&q=80';
    }

    return {
      id: `gen-${index}`,
      name: pName,
      description: `Incrível ${pName} de alta qualidade, selecionado cuidadosamente pela equipa da ${cleanName} para os nossos valiosos clientes em Angola.`,
      price,
      category: 'Novidades',
      imageUrl: img,
      isPromo: index % 3 === 0,
      promoPrice: index % 3 === 0 ? Math.floor(price * 0.85) : undefined,
    };
  }) : [
    {
      id: 'gen-1',
      name: 'Item Clássico Original',
      description: `O produto mais vendido da ${cleanName}. Unidades limitadas disponíveis para entrega em toda a província de Luanda.`,
      price: 25000,
      category: 'Mais Vendidos',
      imageUrl: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=500&q=80',
      isPromo: false,
    }
  ];

  return {
    id: `store-${Date.now()}`,
    slug,
    name: cleanName,
    description: `A melhor opção em Angola para adquirir produtos de ${type}. Fazemos entregas rápidas via moto-boy na província e parcerias com transportadoras interprovinciais.`,
    tagline: 'Criatividade, Rapidez e Segurança Nas Suas Mãos',
    whatsappNumber: '+244923000000',
    logoUrl: '🛍️',
    bannerUrl: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=80',
    theme,
    isPremium: false,
    createdAt: new Date().toISOString(),
    ownerId: 'active-owner',
    products: productSamples,
  };
};
