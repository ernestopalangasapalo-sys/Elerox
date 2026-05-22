import { Broker, Signal } from './types';

export const BROKERS: Broker[] = [
  {
    id: 'quotex',
    name: 'Quotex',
    logoUrl: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=120&h=40&q=80', // Placeholder but customized styling
    minDeposit: 10,
    rating: 4.9,
    features: ['Depósito Instantâneo via PIX', 'Sem Delay nas Entradas', 'Conta Demo Grátis com $10k', 'Suporta OTC de Fim de Semana']
  },
  {
    id: 'pocket_option',
    name: 'Pocket Option',
    logoUrl: 'https://images.unsplash.com/photo-1640340434855-6084b1f4901c?auto=format&fit=crop&w=120&h=40&q=80',
    minDeposit: 10,
    rating: 4.8,
    features: ['Vários Métodos de Depósito', 'Alta Taxa de Lucro (Payout)', 'Robô Integrado Direto via API', 'Atendimento 24/7']
  },
  {
    id: 'iq_option',
    name: 'IQ Option',
    logoUrl: 'https://images.unsplash.com/photo-1621416894569-0f39ed31d247?auto=format&fit=crop&w=120&h=40&q=80',
    minDeposit: 10,
    rating: 4.7,
    features: ['Interface Moderna e Fluida', 'Cadastro Rápido e Seguro', 'Payout Médio de 87%', 'Vídeo Tutoriais Inclusos']
  },
  {
    id: 'olymp_trade',
    name: 'Olymp Trade',
    logoUrl: 'https://images.unsplash.com/photo-1618042164219-62c820f10723?auto=format&fit=crop&w=120&h=40&q=80',
    minDeposit: 10,
    rating: 4.6,
    features: ['Conta Demo de $10.000', 'Processo de Saque Rápido', 'Análise de Tendência Avançada', 'Material Educativo Amplo']
  },
  {
    id: 'binomo',
    name: 'Binomo',
    logoUrl: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=120&h=40&q=80',
    minDeposit: 10,
    rating: 4.5,
    features: ['Torneios Semanais de Demo', 'Suporte em Português', 'Sem Taxas sobre Retiradas', 'Análise Técnica Simples']
  }
];

export const ASSETS = [
  { id: 'EUR_USD', name: 'EUR/USD (Euro / Dólar)', standardPayout: 0.88 },
  { id: 'GBP_USD', name: 'GBP/USD (Libra / Dólar)', standardPayout: 0.86 },
  { id: 'USD_JPY', name: 'USD/JPY (Dólar / Iene)', standardPayout: 0.85 },
  { id: 'EUR_GBP', name: 'EUR/GBP (Euro / Libra)', standardPayout: 0.84 },
  { id: 'AUD_CAD', name: 'AUD/CAD (Dólar Aus. / Dólar Can.)', standardPayout: 0.82 },
  { id: 'EUR_USD_OTC', name: 'EUR/USD [OTC] (Mercado Fechado)', standardPayout: 0.92 },
  { id: 'GBP_USD_OTC', name: 'GBP/USD [OTC] (Mercado Fechado)', standardPayout: 0.90 }
];

export const INITIAL_SIGNALS: Signal[] = [
  {
    id: 'sig-1',
    asset: 'EUR/USD',
    direction: 'CALL',
    time: '14:20',
    expiry: '1 Min',
    assertiveness: 91.4,
    status: 'win'
  },
  {
    id: 'sig-2',
    asset: 'GBP/USD',
    direction: 'PUT',
    time: '14:22',
    expiry: '5 Min',
    assertiveness: 88.7,
    status: 'win'
  },
  {
    id: 'sig-3',
    asset: 'USD/JPY',
    direction: 'CALL',
    time: '14:25',
    expiry: '1 Min',
    assertiveness: 89.2,
    status: 'loss'
  },
  {
    id: 'sig-4',
    asset: 'EUR/USD [OTC]',
    direction: 'CALL',
    time: '14:30',
    expiry: '1 Min',
    assertiveness: 94.5,
    status: 'active'
  },
  {
    id: 'sig-5',
    asset: 'GBP/USD [OTC]',
    direction: 'PUT',
    time: '14:35',
    expiry: '5 Min',
    assertiveness: 92.1,
    status: 'pending'
  }
];

export const FAQS = [
  {
    q: 'O Elorox é realmente 100% gratuito?',
    a: 'Sim, absolutamente! Nós modificamos nossa política para extinguir todos os planos de assinatura. Você não precisa efetuar pagamentos ou assinar planos para usar nossa tecnologia de automação.'
  },
  {
    q: 'Como a plataforma funciona se não há assinaturas?',
    a: 'Você só precisa conectar seu cadastro da corretora através do nosso painel de vinculação. Sua licença gratuita de operações automatizadas é ativada imediatamente assim que detectar saldo para operar na corretora conectada (real ou demo).'
  },
  {
    q: 'Preciso pagar para sacar meu lucro?',
    a: 'Não! Todo o seu lucro acumulado nas operações permanece exclusivamente na sua corretora. Os saques são solicitados diretamente pela corretora para sua conta bancária pessoal (via PIX, banco, etc.), sem taxas de comissão ou intermediários.'
  },
  {
    q: 'O método Martingale é obrigatório?',
    a: 'Não. Você pode configurar o robô para operar SEM Martingale (0 passos) ou utilizar de 1 a 2 níveis adicionais para recuperação inteligente de ordens, dependendo da sua gestão de risco.'
  },
  {
    q: 'Quais corretoras são suportadas?',
    a: 'Atualmente oferecemos conexão nativa de alta velocidade com a Quotex, Pocket Option, IQ Option, Olymp Trade e Binomo.'
  }
];
