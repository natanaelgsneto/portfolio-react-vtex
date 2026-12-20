export const profile = {
  name: "Natanael Guedes",
  role: "",
  location: "João Pessoa, PB — Remoto / Presencial",
  email: "ngsneto@gmail.com",
  github: "https://github.com/Natanaelg",
  linkedin: "https://www.linkedin.com/in/natanaelg/",
  site: "https://natanaelgoficial.wixsite.com/index",
  photo: "/foto.jpg",
  photoAlt: "Foto de Natanael Guedes",
  summary:
    "Profissional de Tecnologia da Informação, formado em Sistemas para Internet (IFPB), com base em testes de software, acessibilidade web (WCAG/WAI/eMAG) e análise de dados.",
  highlights: [
    { label: "Diferencial", value: "QA, WCAG e visão de produto" },
    { label: "Formação", value: "Sistemas para Internet (IFPB)" },
  ],
};

export const vtexSkills = [
  {
    title: "Storefront com React",
    description:
      "Componentes reutiliz?veis, props, estado, composi??o e boas pr?ticas para interfaces de loja perform?ticas e f?ceis de manter.",
    tags: ["React", "Hooks", "Componentiza??o", "Vite"],
  },
  {
    title: "VTEX IO / Store Framework",
    description:
      "Estrutura de temas, blocos, interfaces, site editor e custom apps para evoluir a experi?ncia da loja sem perder governan?a.",
    tags: ["VTEX IO", "Store Theme", "Site Editor", "JSONC"],
  },
  {
    title: "E-commerce & Convers?o",
    description:
      "Aten??o aos pontos que impactam venda: vitrine, PDP, busca, minicart, checkout, SEO, performance e consist?ncia visual.",
    tags: ["PDP", "PLP", "Checkout", "SEO"],
  },
  {
    title: "Qualidade & Acessibilidade",
    description:
      "Testes funcionais, valida??o de fluxos cr?ticos e crit?rios WCAG para garantir que a loja funcione para todo mundo.",
    tags: ["WCAG", "Testes", "Cypress", "UX"],
  },
];

export const projects = [
  {
    name: "Storefront VTEX (conceito)",
    type: "Projeto front-end",
    description:
      "Landing e vitrine de e-commerce em React com componentes de destaque, card de produto, benef?cios e CTA, pensada para migra??o para VTEX IO/Store Framework.",
    stack: ["React", "CSS", "Componentiza??o", "VTEX IO"],
    link: "https://github.com/Natanaelg",
    cta: "Ver GitHub",
  },
  {
    name: "Laborat?rio de Acessibilidade Web",
    type: "Qualidade / WCAG",
    description:
      "Roteiro pr?tico comparando site inacess?vel com refer?ncia W3C WAI, com an?lise WAVE e material de apoio. Base forte para QA de lojas VTEX.",
    stack: ["WCAG", "UX", "Acessibilidade", "Documenta??o"],
    link: "https://github.com/Natanaelg",
    cta: "Ver projeto",
  },
  {
    name: "Automa??o de Testes",
    type: "QA",
    description:
      "Cen?rios BDD em Gherkin e automa??o com Cypress, Robot Framework e Selenium, cobrindo fluxos de sucesso e falha ? aplic?vel a checkout e cadastro.",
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
    title: "QA & Automa??o de Testes",
    items: ["Testes manuais/usabilidade", "Cypress", "Robot Framework", "Selenium (IDE/WebDriver/Grid)", "Appium", "BDD / Gherkin", "Python", "Java"],
  },
  {
    title: "Acessibilidade & UX",
    items: ["WCAG", "WAI-ARIA", "eMAG", "Avalia??o de acessibilidade", "UX"],
  },
  {
    title: "Dados & IA",
    items: ["An?lise e tratamento de dados", "Python", "SQL", "Power BI", "R", "Jupyter", "IA generativa / Prompting", "GitHub Copilot"],
  },
];

export const services = [
  "Implementa??o de componentes React para storefront",
  "Ajustes e evolu??o de tema VTEX IO / Store Framework",
  "Melhorias de acessibilidade (WCAG) em e-commerce",
  "Testes funcionais e automa??o de fluxos cr?ticos",
  "An?lise de UX e pontos de fric??o na jornada de compra",
];
