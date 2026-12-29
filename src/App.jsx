import { profile, vtexSkills, projects, courses, competencies, services, accessibility, titechgeoUrl } from "./data.js";
import { SectionTitle, Tag } from "./components/Ui.jsx";

function Header() {
  return (
    <header className="site-header">
      <div className="container nav">
        <a className="brand" href="#sobre" aria-label="Ir para o início">
          <span className="brand-mark">NG</span>
          <span className="brand-name">{profile.name}</span>
        </a>
        <nav className="nav-links" aria-label="Principal">
          <a href="#sobre">Sobre</a>
          <a href="#skills">Skills</a>
          <a href="#cursos">Cursos</a>
          <a href="#competencias">Competências</a>
          <a href="#projetos">Artigos aprovados</a>
          <a href="#acessibilidade">Acessibilidade</a>
          <a href="#contato" className="btn btn-small">Contato</a>
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" id="sobre">
      <div className="container hero-grid">
        <div className="hero-copy">
          <img className="hero-theme" src="/theme-hero.svg" alt="" aria-hidden="true" width="960" height="320" />
          <p className="eyebrow">Portfólio</p>
          <h1>{profile.name}</h1>
          <p className="hero-lead">{profile.summary}</p>
          <div className="hero-actions">
            <a className="btn" href="#projetos">Ver artigos aprovados</a>
            <a className="btn btn-ghost" href={profile.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
          </div>
          <div className="hero-meta">
            <span>{profile.location}</span>
            <span className="dot" aria-hidden="true" />
            <span>Disponível para oportunidades</span>
          </div>
        </div>

        <div className="hero-panel" aria-label="Destaques">
          <div className="panel-card profile-card">
            <div className="profile-photo-wrap">
              <img
                className="profile-photo"
                src={profile.photo}
                alt={profile.photoAlt}
                width="160"
                height="160"
                loading="eager"
              />
            </div>
            <p className="panel-label">Perfil</p>
            <h2 className="panel-name">{profile.name}</h2>
            <p className="profile-tagline">QA | Analista de Sistemas | UX | Acessibilidade Web (WCAG/WAI/eMAG) | Análise de Dados | Inteligência Artificial</p>
            <div className="highlights">
              {profile.highlights.map((item) => (
                <div className="highlight" key={item.label}>
                  <span className="highlight-label">{item.label}</span>
                  <strong className="highlight-value">{item.value}</strong>
                </div>
              ))}
            </div>
          </div>
          <div className="panel-note">
            <span className="note-icon" aria-hidden="true">&lt;/&gt;</span>
            <p>
              <strong>Do QA ao front-end:</strong> eu penso no componente, no fluxo de compra e no
              critério de aceite.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function VtexSection() {
  return (
    <section className="section" id="skills">
      <div className="container">
        <SectionTitle
          eyebrow="Skills"
          title="Ferramentas"
          lead="Stack de teste, dados, acessibilidade e interface."
        />
        <div className="cards-grid">
          {vtexSkills.map((skill) => (
            <article className="card" key={skill.title}>
              <h3>{skill.title}</h3>
              <p>{skill.description}</p>
              <div className="tags">
                {skill.tags.map((t) => (
                  <Tag key={t}>{t}</Tag>
                ))}
              </div>
            </article>
          ))}
        </div>

        <div className="vtex-map">
          <div className="vtex-map-copy">
            <p className="eyebrow">Análise de dados</p>
            <h3>Da informação à decisão</h3>
            <p>
              Organizo e analiso dados para identificar padrões, entender problemas e apoiar decisões com evidências.
            </p>
          </div>
          <ul className="vtex-map-list" aria-label="Etapas da análise de dados">
            <li><span className="map-key">Análise descritiva</span><span className="map-val">O que aconteceu?</span></li>
            <li><span className="map-key">Análise diagnóstica</span><span className="map-val">Por que aconteceu?</span></li>
            <li><span className="map-key">Análise preditiva</span><span className="map-val">O que pode acontecer?</span></li>
            <li><span className="map-key">Análise prescritiva</span><span className="map-val">Que ação pode ser tomada?</span></li>
          </ul>
        </div>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section className="section section-alt" id="projetos">
      <div className="container">
        <SectionTitle
          eyebrow="Publicações"
          title="Artigos aprovados"
          lead="Pesquisas e trabalhos aprovados sobre acessibilidade digital e qualidade."
        />
        <div className="projects-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.name}>
              <div className="project-top">
                <p className="project-type">{project.type}</p>
                <h3>{project.name}</h3>
                <p className="project-desc">{project.description}</p>
              </div>
              <div>
                <div className="tags">
                  {project.stack.map((s) => (
                    <Tag key={s}>{s}</Tag>
                  ))}
                </div>
                <a className="project-link" href={project.link} target="_blank" rel="noreferrer">
                  {project.cta} <span aria-hidden="true">→</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Courses() {
  const categories = [...new Set(courses.map((course) => course.category))];

  return (
    <section className="section" id="cursos">
      <div className="container">
        <SectionTitle
          eyebrow="Formação contínua"
          title="Cursos e certificações"
          lead="Cursos, certificações e eventos de formação compartilhados no LinkedIn."
        />
        {categories.map((category) => (
          <div className="course-group" key={category}>
            <h3 className="course-group-title">{category}</h3>
            <div className="course-grid">
              {courses.filter((course) => course.category === category).map((course) => (
                <article className="card course-card" key={`${course.title}-${course.issuer}`}>
                  <h4>{course.title}</h4>
                  <p>{course.issuer}</p>
                </article>
              ))}
            </div>
          </div>
        ))}
        <a className="project-link course-profile-link" href={profile.linkedin} target="_blank" rel="noreferrer">
          Ver perfil e credenciais no LinkedIn <span aria-hidden="true">→</span>
        </a>
      </div>
    </section>
  );
}
function Competencies() {
  return (
    <section className="section" id="competencias">
      <div className="container split">
        <div>
          <SectionTitle
            eyebrow="Competências"
            title="O que eu entrego"
            lead="Resultados em QA, sistemas, acessibilidade e dados."
          />
          <div className="skills-groups">
            {competencies.map((group) => (
              <article className="card skill-group" key={group.title}>
                <h3>{group.title}</h3>
                <ul className="competency-list">
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>

        <div>
          <div className="services-card">
            <p className="eyebrow">Como podemos ajudar?</p>
            <h3>Titechgeo | Tecnologia, Geoprocessamento e Acessibilidade Digital</h3>
            <p className="services-intro">
              Oferecemos soluções tecnológicas, análises de dados e serviços especializados para pessoas, estudantes e organizações.
            </p>
            <p className="services-label"><strong>Nossos serviços:</strong></p>
            <ul className="check-list">
              {services.map((service) => (
                <li key={service}>
                  <span className="check" aria-hidden="true">✓</span>
                  <span>{service}</span>
                </li>
              ))}
            </ul>
            <p className="services-cta-copy"><strong>Conheça nossos serviços e soluções!</strong></p>
            <a className="project-link" href={titechgeoUrl} target="_blank" rel="noreferrer">
              Conhecer a Titechgeo <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function AccessibilitySection() {
  return (
    <section className="section section-alt" id="acessibilidade">
      <div className="container">
        <SectionTitle
          eyebrow="Acessibilidade"
          title={accessibility.title}
          lead={accessibility.lead}
        />
        <div className="cards-grid">
          <article className="card">
            <h3>Diretrizes e padrões</h3>
            <p>Aplicação de WCAG, WAI-ARIA e eMAG na avaliação de interfaces digitais.</p>
          </article>
          <article className="card">
            <h3>Usabilidade inclusiva</h3>
            <p>Identificação de barreiras que dificultam a navegação e o uso por diferentes pessoas.</p>
          </article>
          <article className="card">
            <h3>Acessibilidade integrada ao QA</h3>
            <p>Inclusão de critérios de acessibilidade em testes funcionais e de usabilidade.</p>
          </article>
        </div>
        <div className="tags mt-6">
          {accessibility.tags.map((tag) => (
            <Tag key={tag}>{tag}</Tag>
          ))}
        </div>
        <div className="contact-actions mt-6">
          {accessibility.links.map((link) => (
            <a className="btn btn-ghost" href={link.url} target="_blank" rel="noreferrer" key={link.label}>
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="section section-contact" id="contato">
      <div className="container contact-card">
        <div>
          <p className="eyebrow">Contato</p>
          <h2>Entre em contato comigo</h2>
          <p className="lead">
            Disponível para vagas de Analista de Testes/QA, Analista de Sistemas e Analista de Dados, além de consultoria em testes de software, dados, Inteligência Artificial, UX, acessibilidade e ensino de ferramentas — remoto ou presencial em João Pessoa.
          </p>
        </div>
        <div className="contact-actions">
          <a className="btn" href={`mailto:${profile.email}`}>{profile.email}</a>
          <a className="btn btn-ghost" href={profile.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a className="btn btn-ghost" href={profile.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a className="btn btn-ghost" href={profile.site} target="_blank" rel="noreferrer">
            Site
          </a>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <p>© {new Date().getFullYear()} {profile.name}. Feito com React.</p>
        <p className="footer-note">Qualidade, acessibilidade e experiência digital.</p>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <div className="app">
      <Header />
      <main>
        <Hero />
        <VtexSection />
        <Projects />
        <Courses />
        <Competencies />
        <AccessibilitySection />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
