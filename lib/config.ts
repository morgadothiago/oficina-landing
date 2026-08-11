// Config central — troca os dados reais da oficina aqui.
// Tudo que os componentes usam (nome, contato, serviços, depoimentos) vem daqui.

export const siteConfig = {
  name: "Oficina Mecânica Central",
  tagline: "Seu carro em boas mãos, com preço justo",
  phoneDisplay: "(11) 4000-0000",
  phoneDigits: "551140000000", // usado no tel: e wa.me
  whatsappDigits: "5511999990000", // número de WhatsApp (com DDI + DDD)
  email: "contato@oficinacentral.com.br",
  address: "Av. das Oficinas, 1234 - Vila Mecânica, São Paulo - SP",
  mapsEmbedSrc:
    "https://www.google.com/maps?q=Av.+Paulista,+São+Paulo,+SP&output=embed",
  hours: [
    { days: "Segunda a Sexta", time: "08:00 – 18:00" },
    { days: "Sábado", time: "08:00 – 13:00" },
    { days: "Domingo", time: "Fechado" },
  ],
  social: {
    instagram: "https://instagram.com/oficinacentral",
    facebook: "https://facebook.com/oficinacentral",
  },
};

export function waLink(message: string) {
  return `https://wa.me/${siteConfig.whatsappDigits}?text=${encodeURIComponent(message)}`;
}

export type Service = {
  icon: "wrench" | "gauge" | "battery" | "car" | "settings" | "shield";
  title: string;
  description: string;
};

export const services: Service[] = [
  {
    icon: "wrench",
    title: "Revisão completa",
    description: "Check-up geral seguindo o manual do fabricante, sem surpresas na fatura.",
  },
  {
    icon: "shield",
    title: "Freios",
    description: "Pastilhas, discos e fluido — segurança em primeiro lugar.",
  },
  {
    icon: "car",
    title: "Suspensão",
    description: "Amortecedores, molas e alinhamento pra rodar liso.",
  },
  {
    icon: "gauge",
    title: "Troca de óleo",
    description: "Óleo e filtros originais, com registro no seu histórico digital.",
  },
  {
    icon: "battery",
    title: "Elétrica e bateria",
    description: "Diagnóstico elétrico completo, troca de bateria na hora.",
  },
  {
    icon: "settings",
    title: "Diagnóstico computadorizado",
    description: "Scanner automotivo pra achar o problema certo, sem tentativa e erro.",
  },
];

export const stats = [
  { value: "15+", label: "anos de experiência" },
  { value: "8.000+", label: "carros atendidos" },
  { value: "90 dias", label: "de garantia no serviço" },
  { value: "100%", label: "orçamento sem compromisso" },
];

export type Testimonial = {
  name: string;
  car: string;
  quote: string;
  rating: number;
};

export const testimonials: Testimonial[] = [
  {
    name: "Marcos Almeida",
    car: "Honda Civic 2019",
    quote:
      "Diagnóstico rápido e preço justo. Expliquei o problema e o carro voltou pronto no mesmo dia.",
    rating: 5,
  },
  {
    name: "Fernanda Souza",
    car: "Chevrolet Onix 2021",
    quote:
      "Atendimento super honesto, não empurraram serviço que eu não precisava. Virei cliente fixa.",
    rating: 5,
  },
  {
    name: "Ricardo Nunes",
    car: "Fiat Toro 2020",
    quote: "Resolveram um problema elétrico que duas outras oficinas não conseguiram identificar.",
    rating: 4,
  },
];

export const galleryPlaceholders = Array.from({ length: 6 }, (_, i) => i + 1);
