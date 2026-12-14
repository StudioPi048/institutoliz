export const formation2027 = {
  information: "https://formacaoliz2027.lovable.app/",
  online: "https://lizformacao2027online.lovable.app/",
  portugal: "https://formacaoliz2027.lovable.app/portugal",
  anchor: "#formacao-2027",
} as const;

export const lizDestinations = {
  directory: "#ecossistema",
  courses: "#cursos",
  platform: "https://hotmart.com/club/instituto-liz",
  publisher: "https://editoraliz.lovable.app/#catalogo",
  congress: "https://congresso-entrelacos-2027.lovable.app/",
  professionals: "https://liz-indica.lovable.app/",
  appointment: "https://wa.me/5548996299166?text=Quero%20agendar%20atendimento%20com%20Let%C3%ADcia%20Baccin",
  appointmentInformation: "https://atendimentolkb.lovable.app",
  app: "https://psicogenealogializ.lovable.app/",
  map: "https://mapadotesouroliz.lovable.app/",
} as const;

export const publicDirectory = [
  {
    title: "Formação e cursos",
    links: [
      { name: "Formação 2027", url: formation2027.anchor, description: "Conheça os caminhos da formação em Psicogenealogia." },
      { name: "Cursos do Instituto", url: lizDestinations.courses, description: "Outros cursos para aprofundar a leitura da história familiar." },
      { name: "Plataforma de aulas", url: lizDestinations.platform, description: "Acesso aos cursos e conteúdos do Instituto na Hotmart." },
    ],
  },
  {
    title: "Livros e eventos",
    links: [
      { name: "Editora Liz", url: lizDestinations.publisher, description: "Catálogo de livros e publicações da Editora Liz." },
      { name: "IV Congresso EntreLaços 2027", url: lizDestinations.congress, description: "Informações sobre o congresso no site oficial." },
    ],
  },
  {
    title: "Atendimento e ferramentas",
    links: [
      { name: "LIZ Indica", url: lizDestinations.professionals, description: "Rede de profissionais formadas no método Liz." },
      { name: "Atendimento com Letícia", url: lizDestinations.appointment, description: "Agendamento individual pelo WhatsApp." },
      { name: "App Psicogenealogia", url: lizDestinations.app, description: "Ferramenta para acompanhar sua jornada." },
      { name: "Mapa do Tesouro", url: lizDestinations.map, description: "Organize sua árvore genealógica e reconheça relações." },
    ],
  },
] as const;