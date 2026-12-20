import { profile, vtexSkills, projects, skillGroups, services } from "./data.js";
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
          <a href="#projetos">Projetos</a>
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
            <a className="btn" href="#projetos">Ver projetos</a>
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
          title="O que eu entrego para e-commerce"
          lead="Combino desenvolvimento front-end com mentalidade de qualidade para evoluir lojas VTEX com segurança, performance e acessibilidade."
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
            <p className="eyebrow">Como eu penso em VTEX</p>
            <h3>React que encaixa no ecossistema da loja</h3>
            <p>
              Em VTEX IO, componentes React viram blocos e apps que convivem com o Store Framework.
              Meu foco é criar peças claras, reutilizáveis e fáceis de operar pelo time.
            </p>
          </div>
          <ul className="vtex-map-list" aria-label="Mapeamento de skills para VTEX">
            <li><span className="map-key">Componente React</span><span className="map-val">Custom block / app VTEX IO</span></li>
            <li><span className="map-key">Props + estado</span><span className="map-val">Configuração via Site Editor / schema</span></li>
            <li><span className="map-key">CSS responsivo</span><span className="map-val">Storefront consistente mobile/desktop</span></li>
            <li><span className="map-key">QA + WCAG</span><span className="map-val">Menos regressão no checkout e na vitrine</span></li>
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
          eyebrow="Projetos"
          title="Trabalhos e estudos selecionados"
          lead="Projetos que conectam front-end, e-commerce, acessibilidade e qualidade de software."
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

function Skills() {
  return (
    <section className="section" id="habilidades">
      <div className="container split">
        <div>
          <SectionTitle
            eyebrow="Habilidades"
            title="Tecnologias e competências"
            lead="Base técnica que combina front-end, e-commerce VTEX, qualidade de software e acessibilidade."
          />
          <div className="skills-groups">
            {skillGroups.map((group) => (
              <article className="card skill-group" key={group.title}>
                <h3>{group.title}</h3>
                <div className="tags">
                  {group.items.map((item) => (
                    <Tag key={item}>{item}</Tag>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>

        <div>
          <div className="services-card">
            <p className="eyebrow">Como posso ajudar</p>
            <h3>Serviços para times de e-commerce</h3>
            <ul className="check-list">
              {services.map((service) => (
                <li key={service}>
                  <span className="check" aria-hidden="true">✓</span>
                  <span>{service}</span>
                </li>
              ))}
            </ul>
            <div className="services-note">
              <p>
                <strong>Stack principal:</strong> React, JavaScript, HTML/CSS, VTEX IO (Store Framework),
                Git, Cypress e acessibilidade WCAG.
              </p>
            </div>
          </div>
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
          <h2>Vamos construir uma loja melhor?</h2>
          <p className="lead">
            Aberto a oportunidades em QA, acessibilidade e e-commerce.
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
        <Skills />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
