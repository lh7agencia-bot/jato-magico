export interface GalleryPhoto {
  id: string;
  url: string;
  title: string;
  caption: string;
  category: string;
  span?: 'wide' | 'tall' | 'standard';
}

export interface VehicleOption {
  id: 'hatch' | 'suv' | 'pickup';
  label: string;
  subtitle: string;
  durationOffsetMin: number;
}

export interface WashPackage {
  id: 'tecnica' | 'completa' | 'premium';
  code: string;
  name: string;
  summary: string;
  baseMinutes: number;
  stages: string[];
}

export interface WashAddon {
  id: string;
  name: string;
  description: string;
  extraMinutes: number;
}

export interface TestimonialItem {
  id: string;
  name: string;
  context: string;
  category: 'Lavagem Técnica' | 'Higienização' | 'Proteção';
  rating: number;
  text: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const BUSINESS = {
  name: 'Jato Mágico | Lava Car',
  shortName: 'Jato Mágico',
  slogan: 'Brilho que seduz',
  niche: 'Lava-jato',
  address: 'R. Bernardino Maciel, 2136 - Vila Oeste, Paraíso do Tocantins - TO, 77600-000',
  shortAddress: 'R. Bernardino Maciel, 2136 - Vila Oeste · Paraíso do Tocantins - TO',
  phoneDisplay: '(63) 99120-7950',
  phoneRaw: '5563991207950',
  whatsappBaseUrl: 'https://wa.me/5563991207950',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=R.+Bernardino+Maciel,+2136+-+Vila+Oeste,+Para%C3%ADso+do+Tocantins+-+TO,+77600-000',
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `${BUSINESS.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
}

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'foto-1',
    url: 'https://lh3.googleusercontent.com/grass-cs/AABkmLeIv73cNKZI4nUKx50Ne6Po8dZsXudJ6gJRNP2RiFO4rcu8QSazoiK8AYmE4cEYzmoXe57LIJaH66OhjSWNbh-6xNsfD1DtzKkrwjuJQsaGywC8x-5vUDQ-XIqloCLRMgdABTXsDBCBXCco=s4800-w1024',
    title: 'Estrutura Jato Mágico | Lava Car',
    caption: 'Área coberta de atendimento na Vila Oeste, preparada para lavagem detalhada e proteção automotiva.',
    category: 'Estrutura',
    span: 'wide',
  },
  {
    id: 'foto-2',
    url: 'https://lh3.googleusercontent.com/grass-cs/AABkmLd6D2ghrD0OKXON_2Jl3q5bK81FsbPxodTTHXmH7l3zHCMSpUA_2xfibbFGiJTl-LuzWpZDvSVIdoqLcjqEcLOzvkudzhZbYulJbMZ_J3wegAckijLN_xIslydBuh4cfm4D_qig-JUiReqe=s4800-w1024',
    title: 'Acabamento e Brilho Espelhado',
    caption: 'Cuidado minucioso em lataria, vidros e caixas de roda para entregar brilho que seduz.',
    category: 'Acabamento',
    span: 'standard',
  },
  {
    id: 'foto-3',
    url: 'https://lh3.googleusercontent.com/grass-cs/AABkmLewxeh_cfKGo3n-lDQUPS2K3It8HN0C8-JywCHZeAbY0-Avp37qF3OPn1jZMQq6NAtZ9Z5RIrXjkUkAUrzg1K8Rq8z8CW8CfPM2ECW0h4VaEBYVM2Lb9rgxZaLJFgPci7MxC_wWk3cAaww=s4800-w1024',
    title: 'Cuidado Interno e Detalhes',
    caption: 'Aspiração profunda, higienização de painéis e atenção aos cantos que fazem diferença no uso diário.',
    category: 'Higienização',
    span: 'standard',
  },
  {
    id: 'foto-4',
    url: 'https://lh3.googleusercontent.com/grass-cs/AABkmLd5_dsBPXPaHWmjWhcDRPFnzu9Yyq-20jl89B-RyePpiX1k8obVgpC6Z6mVwi90LLLHrWDdphNJxY5w1rMh1nlgJqceHqy6XumjHt5F0MsR3Gp1__oGDPyArYYiewbjpH2OgHywyHSKCP0v=s4800-w1024',
    title: 'Pátio e Recepção em Paraíso do Tocantins',
    caption: 'Fácil acesso na R. Bernardino Maciel, 2136, com atendimento ágil para carros de passeio e picapes.',
    category: 'Atendimento',
    span: 'wide',
  },
];

export const VEHICLE_OPTIONS: VehicleOption[] = [
  {
    id: 'hatch',
    label: 'Hatch / Sedan',
    subtitle: 'Carros compactos, médios e executivos',
    durationOffsetMin: 0,
  },
  {
    id: 'suv',
    label: 'SUV / Crossover',
    subtitle: 'Utilitários esportivos e familiares',
    durationOffsetMin: 15,
  },
  {
    id: 'pickup',
    label: 'Picape / 4x4',
    subtitle: 'Caminhonetes, cabine dupla e carga pesada',
    durationOffsetMin: 25,
  },
];

export const WASH_PACKAGES: WashPackage[] = [
  {
    id: 'tecnica',
    code: '01',
    name: 'Lavagem Técnica',
    summary: 'Pré-lavagem desengraxante, shampoo neutro com espuma densa, limpeza de rodas e secagem em microfibra.',
    baseMinutes: 40,
    stages: [
      'Pré-lavagem controlada para soltar poeira e barro sem atrito',
      'Aplicação de espuma de pH neutro com luva de microfibra dedicada',
      'Escovação detalhada de rodas, pinças e caixas de roda',
      'Aspiração interna completa e limpeza de tapetes',
      'Secagem com toalhas de alta absorção e finalizador nos pneus',
    ],
  },
  {
    id: 'completa',
    code: '02',
    name: 'Lavagem Completa + Cera',
    summary: 'Todo o rigor da lavagem técnica aliado à proteção de cera automotiva e condicionamento de plásticos externos.',
    baseMinutes: 65,
    stages: [
      'Pré-lavagem e remoção segura de insetos e resíduos de rodovia',
      'Lavagem técnica em dois baldes com shampoo lubrificante neutro',
      'Limpeza profunda de emblemas, frestas, maçanetas e batentes de porta',
      'Aspiração detalhada, hidratação leve de painel e limpeza de vidros',
      'Aplicação de cera protetora para toque liso e brilho intenso',
    ],
  },
  {
    id: 'premium',
    code: '03',
    name: 'Detalhamento Jato Mágico',
    summary: 'Tratamento completo de estética automotiva para restaurar profundidade de cor, toque acetinado e proteção duradoura.',
    baseMinutes: 110,
    stages: [
      'Descontaminação superficial de pintura contra seiva e fuligem',
      'Lavagem técnica minuciosa de carroceria, rodas e chassi acessível',
      'Higienização interna detalhada com extração de sujeiras em plásticos e tecidos',
      'Condicionamento UV em plásticos externos e borrachas de vedação',
      'Selante protetor de alto brilho com efeito hidrorrepelente',
    ],
  },
];

export const WASH_ADDONS: WashAddon[] = [
  {
    id: 'higienizacao',
    name: 'Higienização de Bancos e Teto',
    description: 'Limpeza profunda para remover manchas, odores e ácaros do estofado.',
    extraMinutes: 35,
  },
  {
    id: 'plasticos',
    name: 'Revitalização de Plásticos Externos',
    description: 'Recupera o tom escuro acetinado de para-choques, frisos e churrasqueira.',
    extraMinutes: 15,
  },
  {
    id: 'cristalizacao',
    name: 'Cristalização de Para-brisa',
    description: 'Película hidrorrepelente que melhora a visibilidade em chuvas fortes.',
    extraMinutes: 15,
  },
  {
    id: 'motor',
    name: 'Limpeza Técnica de Motor',
    description: 'Remoção segura de poeira e oleosidade com proteção dos componentes elétricos.',
    extraMinutes: 25,
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'dep-1',
    name: 'Rafael Oliveira',
    context: 'Picape · Lavagem Completa + Cera',
    category: 'Lavagem Técnica',
    rating: 5,
    text: 'Cheguei com a caminhonete cheia de poeira de estrada de chão e saiu com aspecto de zero km. Caixas de roda impecáveis e nenhum risco na pintura.',
  },
  {
    id: 'dep-2',
    name: 'Camila Ferreira',
    context: 'SUV · Higienização Interna',
    category: 'Higienização',
    rating: 5,
    text: 'O interior ficou com cheiro suave de carro limpo e os bancos claros voltaram ao tom original. Atendimento direto pelo WhatsApp e entrega no horário combinado.',
  },
  {
    id: 'dep-3',
    name: 'Marcelo Tavares',
    context: 'Sedan · Detalhamento e Proteção',
    category: 'Proteção',
    rating: 5,
    text: 'Dá para perceber que usam produtos certos e panos limpos em cada parte do carro. O brilho na pintura preta durou semanas mesmo pegando chuva em Paraíso.',
  },
  {
    id: 'dep-4',
    name: 'Juliana Costa',
    context: 'Hatch · Lavagem Técnica',
    category: 'Lavagem Técnica',
    rating: 5,
    text: 'Local muito fácil de chegar na Vila Oeste. Equipe cuidadosa até nos detalhes do painel e dos vidros internos, sem deixar marcas de pano.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'Preciso agendar horário antes de levar o veículo?',
    answer:
      'Atendemos tanto por ordem de chegada quanto por horário marcado pelo WhatsApp (63) 99120-7950. Para serviços mais completos, como higienização interna ou detalhamento, recomendamos reservar seu horário para evitar espera.',
  },
  {
    id: 'faq-2',
    question: 'Quanto tempo leva uma lavagem no Jato Mágico | Lava Car?',
    answer:
      'Uma lavagem técnica para carros de passeio leva em média de 40 a 55 minutos, dependendo do estado do veículo. SUVs, picapes ou serviços com cera e higienização têm tempo ajustado — você pode simular a duração estimada no nosso configurador acima.',
  },
  {
    id: 'faq-3',
    question: 'Os produtos utilizados podem manchar plásticos ou danificar o verniz?',
    answer:
      'Não. Trabalhamos com shampoos automotivos de pH neutro, luvas de microfibra macia e pincéis específicos para emblemas e cantos, evitando detergentes agressivos que ressecam borrachas ou opacam a pintura.',
  },
  {
    id: 'faq-4',
    question: 'Vocês atendem caminhonetes e veículos com barro de estrada rural?',
    answer:
      'Sim. Possuímos estrutura e pré-lavagem própria para soltar terra vermelha e barro pesado de caixas de roda, estribos e carroceria sem arranhar o verniz durante a esfregação.',
  },
  {
    id: 'faq-5',
    question: 'Onde fica o lava-jato e como chegar?',
    answer:
      'Estamos localizados na R. Bernardino Maciel, 2136 - Vila Oeste, Paraíso do Tocantins - TO, CEP 77600-000. Na seção de contato abaixo você encontra um botão para abrir a rota direta no Google Maps.',
  },
  {
    id: 'faq-6',
    question: 'Como solicito orçamento para higienização de bancos ou lavagem de motor?',
    answer:
      'Basta selecionar os serviços desejados no Simulador Interativo ou preencher o formulário de contato ao final da página. Ao clicar em enviar via WhatsApp, sua mensagem já chega estruturada para confirmarmos valor e disponibilidade na hora.',
  },
];
