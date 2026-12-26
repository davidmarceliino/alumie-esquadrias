export const COMPANY = "BUENO";
export const COMPANY_FULL = "BUENO Esquadrias de Alumínio";
export const CITY = "Campinas · SP";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : "http://localhost:3000")
).replace(/\/$/, "");

export const WHATSAPP_NUMBER = "5519996897021";
export const WHATSAPP_E164 = "+5519996897021";
export const WHATSAPP_DISPLAY = "(19) 99689-7021";
export const INSTAGRAM_HANDLE = "bueno_serralheria";
export const INSTAGRAM_URL = `https://instagram.com/${INSTAGRAM_HANDLE}`;

const WHATSAPP_BASE = `https://wa.me/${WHATSAPP_NUMBER}`;

export function whatsapp(message?: string) {
  return message
    ? `${WHATSAPP_BASE}?text=${encodeURIComponent(message)}`
    : WHATSAPP_BASE;
}

export const navLinks = [
  { href: "#estudio", label: "Estúdio" },
  { href: "#solucoes", label: "Soluções" },
  { href: "#projetos", label: "Projetos" },
  { href: "#processo", label: "Processo" },
] as const;

export type Solution = {
  id: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  message: string;
};

export const solutions: Solution[] = [
  {
    id: "janelas-portas",
    title: "Janelas e portas",
    description:
      "Perfis mínimos, vedação precisa e movimento silencioso para abrir, fechar e enquadrar a paisagem.",
    image: "/images/sol-janelas.jpg",
    alt: "Sala de estar com janelas arqueadas de perfil preto e vista para o jardim",
    message:
      "Olá, gostaria de um orçamento de janelas e portas de alumínio sob medida.",
  },
  {
    id: "fachadas",
    title: "Fachadas e pele de vidro",
    description:
      "Grandes vãos, estrutura aparente e vidros de controle solar. A fachada como parte da arquitetura.",
    image: "/images/sol-fachadas.jpg",
    alt: "Fachada escura com esquadrias de vidro e entrada iluminada",
    message:
      "Olá, gostaria de conversar sobre um projeto de fachada ou pele de vidro.",
  },
  {
    id: "guarda-corpos",
    title: "Guarda-corpos e escadas",
    description:
      "Vidro laminado e alumínio em linhas contínuas, com fixação discreta e segurança normativa.",
    image: "/images/sol-guardacorpos.jpg",
    alt: "Escada com guarda-corpo de vidro e estrutura metálica em ambiente iluminado",
    message:
      "Olá, gostaria de um orçamento de guarda-corpo ou escada com vidro e alumínio.",
  },
  {
    id: "divisorias",
    title: "Divisórias e ambientes",
    description:
      "Planos de vidro que organizam o espaço sem interromper a luz, para escritórios e interiores.",
    image: "/images/sol-divisorias.jpg",
    alt: "Divisórias de vidro com perfis pretos separando ambientes de um escritório",
    message:
      "Olá, gostaria de um orçamento de divisórias de vidro para um ambiente.",
  },
];

export type Mode = {
  num: string;
  title: string;
  description: string;
  features: string[];
  cta: string;
  message: string;
};

/**
 * As duas formas de compra: o projeto sob medida para o vão, ou a esquadria
 * pronta em medida padrão de linha. Mesma fabricação e instalação.
 */
export const modes: Mode[] = [
  {
    num: "01",
    title: "Sob medida",
    description:
      "Fabricada a partir da medição do seu vão. Perfil, vidro e acabamento especificados para o ambiente — do desenho à instalação.",
    features: [
      "Medição no local e compatibilização com o projeto",
      "Desempenho especificado para o vão",
      "Instalação com equipe própria",
    ],
    cta: "Orçar sob medida",
    message:
      "Olá, gostaria de um orçamento de esquadrias sob medida, para o vão do meu projeto.",
  },
  {
    num: "02",
    title: "Pronta · medida padrão",
    description:
      "Esquadrias em medidas padrão de linha, para quem tem o vão definido e quer avançar rápido. O mesmo padrão de fabricação e instalação, com muito menos espera.",
    features: [
      "Medidas padrão de linha",
      "Mais agilidade do pedido à entrega",
      "Mesma fabricação e instalação da BUENO",
    ],
    cta: "Falar sobre medidas prontas",
    message:
      "Olá, gostaria de informações sobre esquadrias prontas, em medidas padrão.",
  },
];

export type Project = {
  id: string;
  title: string;
  place: string;
  image: string;
  alt: string;
};

export const projects: Project[] = [
  {
    id: "residencia-unifamiliar",
    title: "Residência unifamiliar",
    place: "Campinas, SP",
    image: "/images/projeto-01.jpg",
    alt: "Casa branca de dois pavimentos com grandes esquadrias de vidro e piscina",
  },
  {
    id: "casa-de-campo",
    title: "Casa de campo",
    place: "Campinas, SP",
    image: "/images/projeto-02.jpg",
    alt: "Casa de campo com volumes de madeira e esquadrias escuras voltadas para o jardim",
  },
  {
    id: "fachada-residencial",
    title: "Fachada residencial",
    place: "Campinas, SP",
    image: "/images/projeto-03.jpg",
    alt: "Fachada residencial com caixilhos escuros, madeira e um cão no jardim",
  },
  {
    id: "edificio-corporativo",
    title: "Edifício corporativo",
    place: "Campinas, SP",
    image: "/images/projeto-04.jpg",
    alt: "Edifício corporativo com fachada de vidro e brises vazados diante de um pátio",
  },
  {
    id: "area-de-convivencia",
    title: "Área de convivência",
    place: "Campinas, SP",
    image: "/images/projeto-05.jpg",
    alt: "Área de convivência aberta para a piscina com esquadrias de vidro de piso a teto",
  },
];

export const processSteps = [
  {
    title: "Projeto e medição",
    text: "Visitamos a obra, conferimos os vãos e compatibilizamos o desenho com o projeto arquitetônico.",
  },
  {
    title: "Fabricação",
    text: "Corte, usinagem e montagem em ambiente controlado, com conferência dimensional peça por peça.",
  },
  {
    title: "Instalação",
    text: "Equipe própria, proteção dos ambientes e regulagem de todos os componentes no local.",
  },
  {
    title: "Entrega",
    text: "Vistoria final, limpeza e orientação de uso. Assistência técnica depois da obra.",
  },
] as const;

export type Faq = {
  question: string;
  answer: string;
};

export const faqs: Faq[] = [
  {
    question: "A BUENO atende Campinas e região?",
    answer:
      "Sim. Atendemos Campinas e a Região Metropolitana com projeto, fabricação e instalação de esquadrias de alumínio sob medida para obras residenciais e corporativas.",
  },
  {
    question: "Quais esquadrias a BUENO fabrica?",
    answer:
      "Fabricamos janelas e portas, fachadas e pele de vidro, guarda-corpos e escadas, além de divisórias de vidro para interiores e escritórios. Todos os sistemas são dimensionados para o vão e especificados conforme as normas de desempenho.",
  },
  {
    question: "Existe esquadria pronta, com medida padrão?",
    answer:
      "Sim. Além dos projetos sob medida, trabalhamos com esquadrias em medidas padrão de linha. Se o vão já combina com uma medida padrão, o orçamento é imediato e a fabricação e a instalação seguem o mesmo padrão da BUENO.",
  },
  {
    question: "Como funciona o orçamento?",
    answer:
      "Envie a planta ou as medidas do vão pelo WhatsApp. Respondemos com uma orientação técnica e um orçamento sem compromisso, com atendimento em Campinas e região.",
  },
  {
    question: "A BUENO acompanha o projeto até a instalação?",
    answer:
      "Sim. Um único time responde pelo projeto inteiro: medição, compatibilização com o projeto arquitetônico, fabricação, instalação e entrega, com assistência técnica depois da obra.",
  },
  {
    question: "Vocês atendem arquitetos e construtoras?",
    answer:
      "Sim. Trabalhamos desde a compatibilização do projeto, com especificação de perfis e vidros, memorial e acompanhamento de obra ao lado de arquitetos e construtoras.",
  },
];
