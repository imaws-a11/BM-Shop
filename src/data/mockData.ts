import { Product, Coupon, Review, ChatThread, UserProfile, Order } from '../types';

export const ADMIN_EMAIL = 'carmenhelena293@gmail.com';

export const initialUserProfile: UserProfile = {
  id: 'user_123',
  name: 'Lucas Silva',
  email: 'lucas.silva@email.com',
  avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
  role: 'customer',
  coins: 250, // 250 Moedas BM Shop = R$ 2,50
  walletBalance: 120.0,
  claimedCoupons: ['COUPON_FRETE_01', 'COUPON_DESC_20'],
  addresses: [
    {
      id: 'addr_1',
      name: 'Lucas Silva',
      phone: '(11) 98765-4321',
      street: 'Av. Paulista',
      number: '1000',
      complement: 'Apto 42',
      neighborhood: 'Bela Vista',
      city: 'São Paulo',
      state: 'SP',
      zipCode: '01310-100',
      isDefault: true,
    },
    {
      id: 'addr_2',
      name: 'Lucas Silva (Trabalho)',
      phone: '(11) 98765-4321',
      street: 'Rua Funchal',
      number: '200',
      complement: 'Bloco B - 8º andar',
      neighborhood: 'Vila Olímpia',
      city: 'São Paulo',
      state: 'SP',
      zipCode: '04551-060',
      isDefault: false,
    },
  ],
};

export const adminUserProfile: UserProfile = {
  id: 'admin_carmen',
  name: 'Carmen Helena',
  email: 'carmenhelena293@gmail.com',
  avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
  role: 'admin',
  coins: 5000,
  walletBalance: 85200.0,
  claimedCoupons: ['COUPON_FRETE_01', 'COUPON_DESC_20'],
  addresses: [
    {
      id: 'addr_admin',
      name: 'Carmen Helena (Administração BM Shop)',
      phone: '(11) 99876-5432',
      street: 'Av. Brigadeiro Faria Lima',
      number: '3477',
      complement: 'Torre Norte - Andar 15',
      neighborhood: 'Itaim Bibi',
      city: 'São Paulo',
      state: 'SP',
      zipCode: '04538-133',
      isDefault: true,
    },
  ],
};

export const initialCoupons: Coupon[] = [
  {
    id: 'COUPON_FRETE_01',
    code: 'FRETEGRATIS19',
    title: 'Frete Grátis BM Shop',
    description: 'Válido para compras acima de R$ 19 com Garantia BM Shop',
    type: 'free_shipping',
    value: 25.0,
    minSpend: 19.0,
    expiresAt: '2026-12-31',
    claimed: true,
  },
  {
    id: 'COUPON_DESC_20',
    code: 'BMSHOP20OFF',
    title: 'R$ 20 OFF em Tecnologia',
    description: 'Desconto direto em Eletrônicos e Games para compras acima de R$ 100',
    type: 'discount_fixed',
    value: 20.0,
    minSpend: 100.0,
    expiresAt: '2026-12-31',
    claimed: true,
  },
  {
    id: 'COUPON_PCT_15',
    code: 'BOASVINDAS15',
    title: '15% OFF Primeira Compra',
    description: 'Aproveite 15% de desconto (máx. R$ 30) em qualquer departamento',
    type: 'discount_percentage',
    value: 15,
    minSpend: 50.0,
    maxDiscount: 30.0,
    expiresAt: '2026-12-31',
    claimed: false,
  },
  {
    id: 'COUPON_DESC_50',
    code: 'SUPER50OFF',
    title: 'R$ 50 OFF Grandes Compras',
    description: 'Para compras acima de R$ 300 em lojas Oficiais',
    type: 'discount_fixed',
    value: 50.0,
    minSpend: 300.0,
    expiresAt: '2026-12-31',
    claimed: false,
  },
];

export const mockProducts: Product[] = [
  {
    id: 'prod_1',
    title: 'Fone de Ouvido Bluetooth Sem Fio TWS Noise Cancelling com Display Digital LED e Microfone HD',
    price: 49.9,
    originalPrice: 129.9,
    discountPercentage: 61,
    rating: 4.8,
    reviewCount: 3420,
    salesCount: 14200,
    stock: 245,
    category: 'Eletrônicos',
    images: [
      'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1572536147248-ac59a8abfa4b?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=800&auto=format&fit=crop&q=80',
    ],
    description: `🎧 Experimente uma imersão sonora surreal com o novo Fone TWS Pro Max!
Equipado com tecnologia Bluetooth 5.3 ultra estável, baixa latência para jogos (65ms) e estojo de carregamento com display LED de bateria em tempo real.

Destaques:
• Bateria de até 6 horas de reprodução contínua + 24h na case.
• Redução de ruído inteligente CVC 8.0 para chamadas nítidas.
• Resistência à água e suor IPX5 (ideal para treinos e chuva leve).
• Emparelhamento automático instantâneo ao abrir a case.
• Acompanha 3 pares de ponteiras de silicone (P, M, G) e cabo USB-C.`,
    specifications: {
      'Versão do Bluetooth': '5.3',
      'Alcance sem fio': 'Até 10 metros',
      'Capacidade da Bateria Case': '300 mAh',
      'Tempo de Carga': '1.5 horas via USB-C',
      'Garantia': '90 dias direto com o vendedor',
      'Origem': 'Envio Nacional (São Paulo - SP)',
    },
    seller: {
      id: 'seller_tech',
      name: 'TechStore Brasil Oficial',
      avatar: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=150&auto=format&fit=crop&q=80',
      rating: 4.9,
      reviewCount: 18900,
      responseRate: 99,
      responseTime: 'em poucos minutos',
      location: 'São Paulo - SP',
      isOfficial: true,
      isPreferred: false,
      joinedDate: 'Há 3 anos',
      productsCount: 412,
      followersCount: 89400,
    },
    tags: ['Frete Grátis', 'BM Mall', 'Oferta Relâmpago', 'Envio em 24h'],
    variations: {
      name: 'Cor',
      options: [
        { id: 'v_black', name: 'Preto Fosco', stock: 120 },
        { id: 'v_white', name: 'Branco Pérola', stock: 85 },
        { id: 'v_navy', name: 'Azul Marinho', stock: 40 },
      ],
    },
    isFlashDeal: true,
    flashDealSoldPercentage: 84,
    freeShipping: true,
    installments: {
      count: 3,
      value: 16.63,
      interestFree: true,
    },
  },
  {
    id: 'prod_2',
    title: 'Smartwatch Ultra 9 Series Relógio Inteligente Monitor Cardíaco Oxímetro Modo Esporte NFC Resistente à Água',
    price: 89.9,
    originalPrice: 199.0,
    discountPercentage: 55,
    rating: 4.9,
    reviewCount: 2150,
    salesCount: 8920,
    stock: 98,
    category: 'Eletrônicos',
    images: [
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=800&auto=format&fit=crop&q=80',
    ],
    description: `⌚ O Smartwatch mais completo do mercado pelo melhor custo-benefício!
Compatível com Android e iOS, receba mensagens de WhatsApp, faça e receba ligações diretamente pelo relógio.

Funções Principais:
• Monitor cardíaco, pressão arterial, oxigenação no sangue e sono.
• Mais de 50 modos de atividades físicas com contagem de calorias.
• Display HD infinito de 2.0 polegadas de alta sensibilidade.
• Mais de 100 mostradores (watch faces) e opção de colocar sua própria foto.
• Bateria de longa duração: 3 a 5 dias de uso.`,
    specifications: {
      'Tamanho da Tela': '2.0 polegadas IPS HD',
      'Compatibilidade': 'Android 5.0+ / iOS 9.0+',
      'Resistência à água': 'IP68 (resistente a respingos e suor)',
      'Idioma': 'Português Brasil completo',
      'Garantia': '6 meses com nota fiscal',
    },
    seller: {
      id: 'seller_tech',
      name: 'TechStore Brasil Oficial',
      avatar: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=150&auto=format&fit=crop&q=80',
      rating: 4.9,
      reviewCount: 18900,
      responseRate: 99,
      responseTime: 'em poucos minutos',
      location: 'São Paulo - SP',
      isOfficial: true,
      isPreferred: false,
      joinedDate: 'Há 3 anos',
      productsCount: 412,
      followersCount: 89400,
    },
    tags: ['Frete Grátis', 'BM Mall', 'Garantia Estendida'],
    variations: {
      name: 'Cor da Pulseira',
      options: [
        { id: 'v_orange', name: 'Laranja Titânio', stock: 35 },
        { id: 'v_black', name: 'Preto Midnight', stock: 45 },
        { id: 'v_starlight', name: 'Prata / Starlight', stock: 18 },
      ],
    },
    isFlashDeal: true,
    flashDealSoldPercentage: 72,
    freeShipping: true,
    installments: {
      count: 6,
      value: 14.98,
      interestFree: true,
    },
  },
  {
    id: 'prod_3',
    title: 'Kit 5 Camisetas Básicas Masculinas 100% Algodão Penteado Premium Gola Redonda Conforto Total',
    price: 79.9,
    originalPrice: 159.9,
    discountPercentage: 50,
    rating: 4.7,
    reviewCount: 5120,
    salesCount: 22400,
    stock: 540,
    category: 'Moda',
    images: [
      'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=800&auto=format&fit=crop&q=80',
    ],
    description: `👕 Kit com 5 Camisetas Masculinas Básicas Essenciais para o dia a dia.
Produzidas em malha 100% algodão fio 30.1 penteado, proporcionando toque macio, respirabilidade e alta durabilidade sem desbotar ou encolher após as lavagens.

O kit acompanha:
1x Camiseta Preta
1x Camiseta Branca
1x Camiseta Cinza Mescla
1x Camiseta Azul Marinho
1x Camiseta Verde Militar`,
    specifications: {
      'Material': '100% Algodão Penteado 30.1',
      'Modelagem': 'Regular Confortável',
      'Gola': 'Redonda com reforço ombro a ombro',
      'Fabricação': 'Nacional (Brusque - SC)',
    },
    seller: {
      id: 'seller_fashion',
      name: 'Moda Brasil Confecções',
      avatar: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=150&auto=format&fit=crop&q=80',
      rating: 4.8,
      reviewCount: 31200,
      responseRate: 96,
      responseTime: 'em até 1 hora',
      location: 'Brusque - SC',
      isOfficial: false,
      isPreferred: true,
      joinedDate: 'Há 4 anos',
      productsCount: 180,
      followersCount: 45000,
    },
    tags: ['Frete Grátis', 'Vendedor Indicado', 'Mais Vendido da Semana'],
    variations: {
      name: 'Tamanho',
      options: [
        { id: 'v_p', name: 'P (Tórax 50cm)', stock: 90 },
        { id: 'v_m', name: 'M (Tórax 53cm)', stock: 180 },
        { id: 'v_g', name: 'G (Tórax 56cm)', stock: 190 },
        { id: 'v_gg', name: 'GG (Tórax 59cm)', stock: 80 },
      ],
    },
    freeShipping: true,
    installments: {
      count: 4,
      value: 19.97,
      interestFree: true,
    },
  },
  {
    id: 'prod_4',
    title: 'Umidificador e Aromatizador Ultrassônico de Ar LED RGB Efeito Chamas Difusor de Óleos Essenciais Silencioso',
    price: 38.9,
    originalPrice: 89.0,
    discountPercentage: 56,
    rating: 4.8,
    reviewCount: 1680,
    salesCount: 6540,
    stock: 140,
    category: 'Casa & Decoração',
    images: [
      'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1545241047-6083a3684587?w=800&auto=format&fit=crop&q=80',
    ],
    description: `🔥 Transforme o clima da sua casa ou escritório com o Difusor & Umidificador Flame!
Com efeito visual realista de chamas iluminadas por LED e tecnologia ultrassônica silenciosa (<30dB), melhore a umidade do ar e relaxe com seus aromas favoritos.

Recursos:
• Capacidade do tanque: 200ml (duração de até 8 horas contínuas).
• Desligamento automático de segurança ao esgotar a água.
• 2 Modos de iluminação: Chama realista quente ou luz suave.
• Acompanha controle remoto e cabo Type-C.`,
    specifications: {
      'Capacidade': '200 ml',
      'Alimentação': 'USB Type-C (5V/2A)',
      'Ruído': 'Menor que 30 dB',
      'Dimensões': '17 x 7.5 x 10 cm',
    },
    seller: {
      id: 'seller_home',
      name: 'Casa & Charme Decor',
      avatar: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=150&auto=format&fit=crop&q=80',
      rating: 4.9,
      reviewCount: 9400,
      responseRate: 98,
      responseTime: 'em poucos minutos',
      location: 'Curitiba - PR',
      isOfficial: false,
      isPreferred: true,
      joinedDate: 'Há 2 anos',
      productsCount: 145,
      followersCount: 28000,
    },
    tags: ['Frete Grátis', 'Vendedor Indicado', 'Design Inovador'],
    variations: {
      name: 'Cor do Aparelho',
      options: [
        { id: 'v_black', name: 'Preto Minimalista', stock: 80 },
        { id: 'v_white', name: 'Branco Nórdico', stock: 60 },
      ],
    },
    isFlashDeal: true,
    flashDealSoldPercentage: 91,
    freeShipping: true,
    installments: {
      count: 2,
      value: 19.45,
      interestFree: true,
    },
  },
  {
    id: 'prod_5',
    title: 'Teclado Mecânico Gamer RGB Compacto 60% Switch Blue Hot-Swappable Anti-Ghosting Cabo Removível',
    price: 119.0,
    originalPrice: 249.9,
    discountPercentage: 52,
    rating: 4.9,
    reviewCount: 980,
    salesCount: 4300,
    stock: 65,
    category: 'Games',
    images: [
      'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=800&auto=format&fit=crop&q=80',
    ],
    description: `🎮 Eleve sua gameplay para outro patamar com o Teclado Gamer Mechanical 60%!
Design ergonômico ultra compacto que libera mais espaço na mesa para movimentos amplos do mouse.

Destaques:
• Switches mecânicos táteis com resposta de 1ms e durabilidade de 50 milhões de cliques.
• 18 modos dinâmicos de iluminação RGB personalizáveis.
• Teclas Double Shot Injection (as letras nunca desgastam).
• 100% Anti-Ghosting em todas as 61 teclas.
• Cabo USB Type-C trançado e destacável.`,
    specifications: {
      'Formato': 'Compacto 60% (61 teclas)',
      'Tipo de Switch': 'Outemu Blue (Clicky) / Red (Linear)',
      'Conexão': 'USB Type-C removível',
      'Compatibilidade': 'PC, Mac, PS4, PS5, Xbox One/Series',
    },
    seller: {
      id: 'seller_tech',
      name: 'TechStore Brasil Oficial',
      avatar: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=150&auto=format&fit=crop&q=80',
      rating: 4.9,
      reviewCount: 18900,
      responseRate: 99,
      responseTime: 'em poucos minutos',
      location: 'São Paulo - SP',
      isOfficial: true,
      isPreferred: false,
      joinedDate: 'Há 3 anos',
      productsCount: 412,
      followersCount: 89400,
    },
    tags: ['BM Mall', 'Envio Rápido', 'Pronta Entrega'],
    variations: {
      name: 'Tipo de Switch',
      options: [
        { id: 'v_blue', name: 'Switch Blue (Tátil com clique sonoro)', stock: 35 },
        { id: 'v_red', name: 'Switch Red (Linear silencioso e rápido)', stock: 30 },
      ],
    },
    freeShipping: true,
    installments: {
      count: 6,
      value: 19.83,
      interestFree: true,
    },
  },
  {
    id: 'prod_6',
    title: 'Sérum Facial Clareador Vitamina C Pura 20% Ácido Hialurônico Anti-Idade Efeito Lifting 30ml',
    price: 32.5,
    originalPrice: 65.0,
    discountPercentage: 50,
    rating: 4.8,
    reviewCount: 4210,
    salesCount: 18900,
    stock: 310,
    category: 'Beleza & Saúde',
    images: [
      'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1608248597359-548767e78078?w=800&auto=format&fit=crop&q=80',
    ],
    description: `✨ Pele radiante, uniforme e rejuvenescida em poucas semanas!
O Sérum Facial Glow Vitamina C combina alta concentração de ativos antioxidantes com Ácido Hialurônico de baixo peso molecular para hidratação profunda.

Benefícios Comprovados:
• Clareia manchas de sol, acne e melasma.
• Estimula a produção natural de colágeno.
• Reduz linhas de expressão e rugas finas.
• Textura leve, não oleosa, de rápida absorção.
• Vegano, cruelty-free e dermatologicamente testado.`,
    specifications: {
      'Volume': '30 ml com conta-gotas',
      'Tipo de Pele': 'Todos os tipos, inclusive oleosas e sensíveis',
      'Frequência de Uso': 'Diurno (com protetor) e noturno',
      'Registro ANVISA': '25351.489210/2023-88',
    },
    seller: {
      id: 'seller_beauty',
      name: 'Dermacare Cosméticos',
      avatar: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=150&auto=format&fit=crop&q=80',
      rating: 4.9,
      reviewCount: 12500,
      responseRate: 97,
      responseTime: 'em 30 minutos',
      location: 'Rio de Janeiro - RJ',
      isOfficial: true,
      isPreferred: false,
      joinedDate: 'Há 2 anos',
      productsCount: 95,
      followersCount: 34000,
    },
    tags: ['Frete Grátis', 'BM Mall', 'Cosmético Registrado ANVISA'],
    freeShipping: true,
    installments: {
      count: 2,
      value: 16.25,
      interestFree: true,
    },
  },
  {
    id: 'prod_7',
    title: 'Mochila Impermeável Antifurto para Notebook 15.6 com Entrada USB e Trava por Segredo Reforçada',
    price: 64.9,
    originalPrice: 139.9,
    discountPercentage: 54,
    rating: 4.8,
    reviewCount: 1840,
    salesCount: 7800,
    stock: 115,
    category: 'Acessórios',
    images: [
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?w=800&auto=format&fit=crop&q=80',
    ],
    description: `🎒 A mochila ideal para trabalho, faculdade, viagens e deslocamento urbano diário.
Feita em tecido Oxford impermeável de alta densidade resistente a rasgos e arranhões.

Diferenciais:
• Trava de segurança com segredo de 3 dígitos acoplada.
• Porta USB externa com cabo interno para conectar sua powerbank.
• Compartimento almofadado dedicado para notebook de até 15.6 polegadas.
• Bolso oculto traseiro antifurto para celular e passaporte/carteira.
• Alças ergonômicas acolchoadas respiráveis em favo de mel.`,
    specifications: {
      'Capacidade': '35 Litros',
      'Material': 'Poliéster Oxford Impermeável',
      'Compartimento Notebook': 'Até 15.6 polegadas',
      'Peso': '650g',
    },
    seller: {
      id: 'seller_fashion',
      name: 'Moda Brasil Confecções',
      avatar: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=150&auto=format&fit=crop&q=80',
      rating: 4.8,
      reviewCount: 31200,
      responseRate: 96,
      responseTime: 'em até 1 hora',
      location: 'Brusque - SC',
      isOfficial: false,
      isPreferred: true,
      joinedDate: 'Há 4 anos',
      productsCount: 180,
      followersCount: 45000,
    },
    tags: ['Frete Grátis', 'Vendedor Indicado', 'Pronta Entrega'],
    variations: {
      name: 'Cor',
      options: [
        { id: 'v_black', name: 'Preto Executivo', stock: 65 },
        { id: 'v_grey', name: 'Cinza Grafite', stock: 35 },
        { id: 'v_blue', name: 'Azul Escuro', stock: 15 },
      ],
    },
    freeShipping: true,
    installments: {
      count: 3,
      value: 21.63,
      interestFree: true,
    },
  },
  {
    id: 'prod_8',
    title: 'Mini Processador e Triturador Elétrico de Alimentos Portátil Sem Fio 250ml 3 Lâminas Inox Recarregável',
    price: 26.9,
    originalPrice: 59.9,
    discountPercentage: 55,
    rating: 4.7,
    reviewCount: 6890,
    salesCount: 34500,
    stock: 420,
    category: 'Casa & Decoração',
    images: [
      'https://images.unsplash.com/photo-1590794056226-79ef3a8147e1?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1584990347449-39b56f8fba3b?w=800&auto=format&fit=crop&q=80',
    ],
    description: `🧄 Pique alho, cebola, temperos, nozes, legumes e carnes em segundos apenas apertando um botão!
Prático, sem fios e muito fácil de lavar.

Vantagens:
• 3 Lâminas afiadas em aço inoxidável 304.
• Recarregável via USB (acompanha cabo).
• Recipiente livre de BPA de 250ml seguro para alimentos.
• Trava de segurança inteligente que só funciona com o copo encaixado.`,
    specifications: {
      'Capacidade': '250 ml',
      'Potência': '45W',
      'Bateria': '1200 mAh Recarregável',
      'Material': 'Plástico ABS Food Grade + Aço Inox',
    },
    seller: {
      id: 'seller_home',
      name: 'Casa & Charme Decor',
      avatar: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=150&auto=format&fit=crop&q=80',
      rating: 4.9,
      reviewCount: 9400,
      responseRate: 98,
      responseTime: 'em poucos minutos',
      location: 'Curitiba - PR',
      isOfficial: false,
      isPreferred: true,
      joinedDate: 'Há 2 anos',
      productsCount: 145,
      followersCount: 28000,
    },
    tags: ['Super Barato', 'Mais Vendido', 'Frete Grátis'],
    variations: {
      name: 'Cor',
      options: [
        { id: 'v_green', name: 'Verde Menta', stock: 210 },
        { id: 'v_pink', name: 'Rosa Pastel', stock: 110 },
        { id: 'v_white', name: 'Branco', stock: 100 },
      ],
    },
    isFlashDeal: true,
    flashDealSoldPercentage: 95,
    freeShipping: true,
    installments: {
      count: 1,
      value: 26.9,
      interestFree: true,
    },
  },
];

export const mockReviews: Record<string, Review[]> = {
  prod_1: [
    {
      id: 'rev_1',
      productId: 'prod_1',
      userId: 'user_mariana',
      userName: 'Mariana Costa',
      userAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
      rating: 5,
      date: '28/08/2026',
      comment: 'Gente, simplesmente perfeito!! O som é muito limpo, o grave bate forte sem chiar e a bateria durou mais de 6 horas diretas na minha viagem. A telinha de LED ajuda demais pra saber quanto falta de carga. Chegou em 3 dias úteis aqui em SP.',
      variationBought: 'Preto Fosco',
      helpfulCount: 42,
      userLiked: false,
      images: [
        'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=600&auto=format&fit=crop&q=80',
        'https://images.unsplash.com/photo-1572536147248-ac59a8abfa4b?w=600&auto=format&fit=crop&q=80',
      ],
      sellerReply: {
        date: '28/08/2026',
        comment: 'Ficamos muito felizes que você adorou Mariana! 🧡 Qualquer dúvida no uso do fone ou pareamento, nossa equipe está no chat à sua disposição.',
      },
      verifiedPurchase: true,
      aspectRatings: {
        quality: 5,
        shippingSpeed: 5,
        packaging: 5,
        sellerService: 5,
      },
    },
    {
      id: 'rev_2',
      productId: 'prod_1',
      userId: 'user_rodrigo',
      userName: 'Rodrigo M.',
      userAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
      rating: 5,
      date: '24/08/2026',
      comment: 'Custo-benefício imbatível. Fone confortável de usar na academia, não cai da orelha nem correndo na esteira. O isolamento passivo de ruído funciona muito bem. Recomendo 100%!',
      variationBought: 'Branco Pérola',
      helpfulCount: 18,
      userLiked: true,
      verifiedPurchase: true,
      aspectRatings: {
        quality: 5,
        shippingSpeed: 5,
        packaging: 4,
        sellerService: 5,
      },
    },
    {
      id: 'rev_3',
      productId: 'prod_1',
      userId: 'user_camila',
      userName: 'Camila Albuquerque',
      userAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
      rating: 4,
      date: '19/08/2026',
      comment: 'O produto é muito bom pelo valor pago. O microfone para chamadas em ambientes com muito barulho pega um pouco de eco, mas para ouvir músicas e podcasts é nota 10.',
      variationBought: 'Azul Marinho',
      helpfulCount: 7,
      verifiedPurchase: true,
      aspectRatings: {
        quality: 4,
        shippingSpeed: 5,
        packaging: 5,
        sellerService: 5,
      },
    },
  ],
  prod_2: [
    {
      id: 'rev_201',
      productId: 'prod_2',
      userId: 'user_felipe',
      userName: 'Felipe Santos',
      userAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
      rating: 5,
      date: '27/08/2026',
      comment: 'Relógio sensacional! A tela é enorme e com cores muito vivas. Consegui sincronizar direto com o WhatsApp e atendo as ligações direto no pulso. Pulseira laranja é muito estilosa.',
      variationBought: 'Laranja Titânio',
      helpfulCount: 29,
      images: [
        'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&auto=format&fit=crop&q=80',
      ],
      sellerReply: {
        date: '27/08/2026',
        comment: 'Muito obrigado pela preferência Felipe! O Ultra 9 é um dos nossos campeões de satisfação. Grande abraço!',
      },
      verifiedPurchase: true,
      aspectRatings: {
        quality: 5,
        shippingSpeed: 5,
        packaging: 5,
        sellerService: 5,
      },
    },
  ],
};

export const initialChatThreads: ChatThread[] = [
  {
    id: 'thread_tech',
    sellerId: 'seller_tech',
    sellerName: 'TechStore Brasil Oficial',
    sellerAvatar: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=150&auto=format&fit=crop&q=80',
    isOfficial: true,
    lastMessage: 'Olá Lucas! Temos estoque pronta entrega sim. Enviamos no mesmo dia para pedidos feitos até as 14h.',
    lastMessageTime: '10:42',
    unreadCount: 1,
    productId: 'prod_1',
    productTitle: 'Fone de Ouvido Bluetooth Sem Fio TWS Noise Cancelling',
    productPrice: 49.9,
    productImage: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=200&auto=format&fit=crop&q=80',
    messages: [
      {
        id: 'msg_1',
        threadId: 'thread_tech',
        senderId: 'user',
        senderName: 'Lucas Silva',
        text: 'Olá! O fone Bluetooth tem pronta entrega na cor Preto Fosco? Chega rápido para SP?',
        timestamp: '10:40',
        isRead: true,
        productId: 'prod_1',
        productSnippet: {
          title: 'Fone de Ouvido Bluetooth Sem Fio TWS Noise Cancelling',
          price: 49.9,
          imageUrl: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=200&auto=format&fit=crop&q=80',
        },
      },
      {
        id: 'msg_2',
        threadId: 'thread_tech',
        senderId: 'seller',
        senderName: 'TechStore Brasil Oficial',
        text: 'Olá Lucas! Temos estoque pronta entrega sim. Enviamos no mesmo dia para pedidos feitos até as 14h.',
        timestamp: '10:42',
        isRead: false,
      },
    ],
  },
  {
    id: 'thread_fashion',
    sellerId: 'seller_fashion',
    sellerName: 'Moda Brasil Confecções',
    sellerAvatar: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=150&auto=format&fit=crop&q=80',
    isPreferred: true,
    lastMessage: 'Perfeito! Se você quiser trocar alguma cor do kit de camisetas, pode nos avisar por aqui.',
    lastMessageTime: 'Ontem',
    unreadCount: 0,
    productId: 'prod_3',
    productTitle: 'Kit 5 Camisetas Básicas Masculinas 100% Algodão',
    productPrice: 79.9,
    productImage: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=200&auto=format&fit=crop&q=80',
    messages: [
      {
        id: 'msg_f1',
        threadId: 'thread_fashion',
        senderId: 'user',
        senderName: 'Lucas Silva',
        text: 'Boa tarde! As camisetas do kit encolhem na primeira lavagem?',
        timestamp: 'Ontem 15:30',
        isRead: true,
      },
      {
        id: 'msg_f2',
        threadId: 'thread_fashion',
        senderId: 'seller',
        senderName: 'Moda Brasil Confecções',
        text: 'Boa tarde Lucas! Não encolhem, nosso algodão passa por processo de pré-encolhimento e penteado.',
        timestamp: 'Ontem 15:35',
        isRead: true,
      },
      {
        id: 'msg_f3',
        threadId: 'thread_fashion',
        senderId: 'seller',
        senderName: 'Moda Brasil Confecções',
        text: 'Perfeito! Se você quiser trocar alguma cor do kit de camisetas, pode nos avisar por aqui.',
        timestamp: 'Ontem 15:36',
        isRead: true,
      },
    ],
  },
];

export const initialOrders: Order[] = [
  {
    id: 'ord_101',
    orderNumber: 'BM-2026-98124',
    createdAt: '03/03/2026 14:22',
    items: [
      {
        product: mockProducts[0],
        quantity: 1,
        price: 49.9,
        variation: {
          id: 'v1',
          name: 'Preto Fosco',
          stock: 45,
        },
      },
    ],
    seller: mockProducts[0].seller,
    totalProductsAmount: 49.9,
    shippingFee: 0,
    couponDiscount: 10.0,
    coinsDiscount: 2.5,
    totalPaid: 37.4,
    status: 'shipped',
    paymentMethod: 'pix',
    paymentDetails: {
      pixCode: '00020126580014br.gov.bcb.pix0136e0d9b4-bmshop-ord-101',
      pixQrCodeUrl: 'https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=bmshop_pix_101',
    },
    shippingAddress: initialUserProfile.addresses[0],
    trackingCode: 'BR-981240-BMS',
    estimatedDelivery: '08/03/2026',
    timeline: [
      {
        status: 'awaiting_payment',
        title: 'Pedido Realizado',
        description: 'Aguardando confirmação de pagamento',
        date: '03/03/2026 14:22',
        completed: true,
      },
      {
        status: 'paid',
        title: 'Pagamento Confirmado (Garantia BM Shop)',
        description: 'Valor seguro em custódia até entrega',
        date: '03/03/2026 14:24',
        completed: true,
      },
      {
        status: 'preparing',
        title: 'Em Separação pelo Vendedor',
        description: 'TechStore Brasil embalou seu pedido',
        date: '04/03/2026 09:15',
        completed: true,
      },
      {
        status: 'shipped',
        title: 'Objeto Postado em Trânsito',
        description: 'Centro de Distribuição Cajamar - SP',
        date: '04/03/2026 16:30',
        completed: true,
      },
    ],
  },
  {
    id: 'ord_102',
    orderNumber: 'BM-2026-98199',
    createdAt: '01/03/2026 11:05',
    items: [
      {
        product: mockProducts[1],
        quantity: 1,
        price: 139.9,
      },
    ],
    seller: mockProducts[1].seller,
    totalProductsAmount: 139.9,
    shippingFee: 0,
    couponDiscount: 20.0,
    coinsDiscount: 0,
    totalPaid: 119.9,
    status: 'delivered',
    paymentMethod: 'credit_card',
    paymentDetails: {
      cardLast4: '4242',
      installments: 3,
    },
    shippingAddress: initialUserProfile.addresses[0],
    trackingCode: 'BR-772910-BMS',
    estimatedDelivery: '04/03/2026',
    isReviewed: false,
    timeline: [
      {
        status: 'awaiting_payment',
        title: 'Pedido Realizado',
        description: 'Aguardando operadora de cartão',
        date: '01/03/2026 11:05',
        completed: true,
      },
      {
        status: 'paid',
        title: 'Pagamento Aprovado',
        description: 'Cartão de crédito em 3x sem juros',
        date: '01/03/2026 11:06',
        completed: true,
      },
      {
        status: 'preparing',
        title: 'Preparado para Envio',
        description: 'Vendedor despachou para a transportadora',
        date: '01/03/2026 17:00',
        completed: true,
      },
      {
        status: 'shipped',
        title: 'Saiu para Entrega',
        description: 'Motorista em rota de entrega',
        date: '04/03/2026 08:30',
        completed: true,
      },
      {
        status: 'delivered',
        title: 'Objeto Entregue com Sucesso',
        description: 'Entregue na portaria para Lucas Silva',
        date: '04/03/2026 14:10',
        completed: true,
      },
    ],
  },
];
