export const profile = {
  name: "Natanael Guedes",
  role: "Analista de Testes | QA | Acessibilidade Web",
  location: "João Pessoa, PB — Remoto / Presencial",
  email: "ngsneto@gmail.com",
  github: "https://github.com/Natanaelg",
  linkedin: "https://www.linkedin.com/in/natanaelg/",
  site: "https://natanaelgoficial.wixsite.com/index",
  photo: "/foto.jpg",
  photoAlt: "Foto de Natanael Guedes",
  tagline: "QA | Analista de Sistemas | UX | Acessibilidade Web (WCAG/WAI/eMAG) | Análise de Dados | Inteligência Artificial",
  summary:
    "Profissional de Tecnologia da Informação, formado em Sistemas para Internet (IFPB), com experiência em Análise de Testes, QA, Automação de Testes, Análise de Sistemas e Acessibilidade Web (WCAG/WAI/eMAG). Também atuo com UX e Inteligência Artificial, e estou em evolução para desenvolvimento front-end com React aplicado a e-commerce VTEX, unindo qualidade, performance e conversão.",
  highlights: [
    { label: "Foco", value: "React + VTEX IO / Store Framework" },
    { label: "Diferencial", value: "QA, WCAG e visão de produto" },
    { label: "Formação", value: "Sistemas para Internet (IFPB)" },
  ],
};

export const vtexSkills = [
  {
    title: "Storefront com React",
    description:
      "Componentes reutilizáveis, props, estado, composição e boas práticas para interfaces de loja performáticas e fáceis de manter.",
    tags: ["React", "Hooks", "Componentização", "Vite"],
  },
  {
    title: "VTEX IO / Store Framework",
    description:
      "Estrutura de temas, blocos, interfaces, site editor e custom apps para evoluir a experiência da loja sem perder governança.",
    tags: ["VTEX IO", "Store Theme", "Site Editor", "JSONC"],
  },
  {
    title: "E-commerce & Conversão",
    description:
      "Atenção aos pontos que impactam venda: vitrine, PDP, busca, minicart, checkout, SEO, performance e consistência visual.",
    tags: ["PDP", "PLP", "Checkout", "SEO"],
  },
  {
    title: "Qualidade & Acessibilidade",
    description:
      "Testes funcionais, validação de fluxos críticos e critérios WCAG para garantir que a loja funcione para todo mundo.",
    tags: ["WCAG", "Testes", "Cypress", "UX"],
  },
];

export const projects = [
  {
    name: "Storefront VTEX (conceito)",
    type: "Projeto front-end",
    description:
      "Landing e vitrine de e-commerce em React com componentes de destaque, card de produto, benefícios e CTA, pensada para migração para VTEX IO/Store Framework.",
    stack: ["React", "CSS", "Componentização", "VTEX IO"],
    link: "https://github.com/Natanaelg",
    cta: "Ver GitHub",
  },
  {
    name: "Laboratório de Acessibilidade Web",
    type: "Qualidade / WCAG",
    description:
      "Roteiro prático comparando site inacessível com referência W3C WAI, com análise WAVE e material de apoio. Base forte para QA de lojas VTEX.",
    stack: ["WCAG", "UX", "Acessibilidade", "Documentação"],
    link: "https://github.com/Natanaelg",
    cta: "Ver projeto",
  },
  {
    name: "Automação de Testes",
    type: "QA",
    description:
      "Cenários BDD em Gherkin e automação com Cypress, Robot Framework e Selenium, cobrindo fluxos de sucesso e falha — aplicável a checkout e cadastro.",
    stack: ["Cypress", "Robot Framework", "Selenium", "Gherkin"],
    link: "https://natanaelgoficial.wixsite.com/index/testedesoftware",
    cta: "Ver testes",
  },
];

export const skillGroups = [
  {
    title: "Front-end",
    items: ["React", "JavaScript (ES6+)", "HTML5", "CSS3", "Responsividade", "Vite", "Git / GitHub"],
  },
  {
    title: "VTEX & E-commerce",
    items: ["VTEX IO", "Store Framework", "Store Theme", "Site Editor", "PDP / PLP / Minicart / Checkout", "SEO para e-commerce"],
  },
  {
    title: "QA & Automação de Testes",
    items: ["Analista de Testes", "QA", "Automação de Testes", "Testes manuais/usabilidade", "Cypress", "Playwright", "Robot Framework", "Selenium (IDE/WebDriver/Grid)", "Appium", "BDD / Gherkin", "Python", "Java"],
  },
  {
    title: "Acessibilidade & UX",
    items: ["Acessibilidade Web", "WCAG", "WAI-ARIA", "eMAG", "Avaliação de acessibilidade", "UX", "Analista de Sistemas"],
  },
  {
    title: "Dados & IA",
    items: ["Análise e tratamento de dados", "Python", "SQL", "Power BI", "R", "Jupyter", "Inteligência Artificial", "IA generativa / Prompting", "Agente de IA", "GitHub Copilot"],
  },
];

export const services = [
  "Implementação de componentes React para storefront",
  "Ajustes e evolução de tema VTEX IO / Store Framework",
  "Melhorias de acessibilidade (WCAG) em e-commerce",
  "Testes funcionais e automação de fluxos críticos",
  "Análise de UX e pontos de fricção na jornada de compra",
];
