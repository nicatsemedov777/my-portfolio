import './style.css'

interface Job {
  role: string;
  company: string;
  context: string;
  period: string;
  summary: string;
  points: string[];
  tags: string[];
}

const data = {
  name: 'Nicat Samadov',
  email: 'nijatsmdov@gmail.com',
  github: 'https://github.com/nicatsemedov777',
  linkedin: 'https://www.linkedin.com/in/nicatsamadov/',
  careerStart: new Date(2024, 1, 1),

  current: {
    role: 'Junior Backend Developer',
    company: 'ABB Bank',
    team: 'Card Tribe',
    period: 'Mar 2026 — Present',
    summary: 'Building the backend behind the bank’s card products — from the moment a customer orders a card to the moment it is personalized and handed over.',
    points: [
      'Develop Java / Spring Boot microservices for card ordering, issuance and personalization.',
      'Model and automate card business processes as Camunda BPMN workflows, including versioned process rollouts.',
      'Integrate card fee payments — cash, non-cash, terminal and mobile pay — with the bank’s shared payment component via asynchronous message correlation.',
      'Ship through GitLab CI to OpenShift, behind SonarQube quality gates, with Grafana and Dynatrace monitoring.'
    ],
    tags: ['Java', 'Spring Boot', 'Camunda BPMN', 'Microservices', 'OpenShift', 'GitLab CI']
  },

  jobs: [
    {
      role: 'Backend Developer',
      company: 'Birainy',
      context: 'Product startup',
      period: 'Apr — Oct 2025',
      summary: 'Owned the server side: infrastructure, deployment and the services running on it.',
      points: [
        'Led the domain migration and Ubuntu server deployment.',
        'Nginx reverse proxy with Cloudflare DNS and SSL.',
        'CI/CD for dockerized Spring Boot, PostgreSQL and WebSocket services.'
      ],
      tags: ['Docker', 'Nginx', 'CI/CD']
    },
    {
      role: 'Backend Developer',
      company: 'Phoenixmild Sat',
      context: 'Education platform',
      period: 'Mar 2024 — Feb 2025',
      summary: 'Designed the backend from an empty repository.',
      points: [
        'Full backend architecture and relational data model.',
        'Bulk user import on Spring Batch.',
        'Email automation with AWS SES, storage on S3, certificate generation.'
      ],
      tags: ['Spring Batch', 'AWS', 'PostgreSQL']
    },
    {
      role: 'Backend Developer Intern',
      company: 'Imalionshop',
      context: 'E-commerce startup',
      period: 'Feb — Apr 2024',
      summary: 'First production codebase.',
      points: [
        'JWT authentication and authorization.',
        'Data access with Spring Data JPA, email notifications.'
      ],
      tags: ['Spring Security', 'JPA']
    },
    {
      role: 'IT Operator',
      company: 'TDS Consulting',
      context: 'Part-time',
      period: 'Jan 2024 — Jun 2025',
      summary: 'Configured and supported business software.',
      points: [
        'Wrote technical user documentation.',
        'Supported IT audits and system monitoring.'
      ],
      tags: ['Support', 'Docs']
    }
  ] as Job[],

  project: {
    name: 'Məhsul-Plus',
    tagline: 'Business management platform',
    link: 'https://mehsulplus.store/',
    problem: 'Inventory, sales, warehouse and payments lived in spreadsheets and disconnected tools.',
    built: 'One backend for inventory and sales, warehouse operations, financial transactions and company payments — behind secure authentication.',
    outcomes: ['Less manual work', 'One source of truth', 'Consistent processes'],
    stack: ['Java', 'Spring Boot', 'JPA', 'PostgreSQL', 'REST', 'Docker']
  },

  stack: [
    { label: 'Core', icon: '{ }', items: ['Java 8 / 11 / 17', 'Spring Boot', 'Spring Security', 'Spring Data JPA', 'Hibernate', 'WebFlux', 'Spring Batch'] },
    { label: 'Architecture', icon: '⇄', items: ['Microservices', 'REST design', 'Camunda BPMN', 'Apache Kafka', 'OAuth2 / JWT'] },
    { label: 'Data', icon: '▤', items: ['PostgreSQL', 'Redis', 'Cassandra', 'Liquibase'] },
    { label: 'Delivery', icon: '↗', items: ['Docker', 'OpenShift', 'GitLab CI', 'Nginx', 'Git'] },
    { label: 'Quality', icon: '✓', items: ['JUnit', 'SonarQube', 'Prometheus', 'Grafana', 'Dynatrace'] },
    { label: 'Cloud', icon: '☁', items: ['AWS S3', 'AWS SES', 'DigitalOcean', 'Cloudflare'] }
  ],

  education: [
    { title: 'MBA', place: 'Baku Eurasian University', period: '2025 — 2027', note: 'In progress' },
    { title: 'BSc Computer Science', place: 'Academy of Public Administration', period: '2021 — 2025', note: 'Major in Programming' },
    { title: 'Backend Programming', place: 'IKT Lab · Technest Scholarship', period: '2023', note: 'Java SE & EE' }
  ],

  certifications: ['IELTS (IDP)', 'Programming Diploma', 'HackerRank — Java'],
  languages: ['Azerbaijani', 'English', 'Turkish']
};

const arrow = `<svg class="ico" viewBox="0 0 16 16" aria-hidden="true"><path d="M4.5 11.5l7-7M6 4.5h5.5V10" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

function yearsShipping(): string {
  const months = (new Date().getFullYear() - data.careerStart.getFullYear()) * 12 + (new Date().getMonth() - data.careerStart.getMonth());
  return (Math.floor((months / 12) * 10) / 10).toFixed(1);
}

const chips = (items: string[], cls = 'chips') => `<ul class="${cls}">${items.map(i => `<li>${i}</li>`).join('')}</ul>`;

function nav(): string {
  return `
  <header class="nav" id="nav">
    <div class="nav__pill">
      <a href="#top" class="nav__brand" aria-label="Home"><span class="nav__mark">ns</span><span class="nav__name">Nicat Samadov</span></a>
      <nav aria-label="Primary">
        <ul class="nav__links" id="nav-links">
          <li><a href="#work">Work</a></li>
          <li><a href="#project">Project</a></li>
          <li><a href="#stack">Stack</a></li>
          <li><a href="#about">About</a></li>
        </ul>
      </nav>
      <a href="#contact" class="nav__cta">Contact</a>
    </div>
  </header>`;
}

function flow(): string {
  return `
  <svg viewBox="0 0 360 96" class="flow" aria-hidden="true">
    <path class="flow__line" d="M22 40 H52 M120 40 H140 M168 40 H188 M256 40 H276 M304 40 H326"/>
    <path class="flow__line flow__line--dash" d="M154 54 V80 H222 V54"/>
    <circle cx="14" cy="40" r="8" class="flow__ev"/>
    <rect x="52" y="24" width="68" height="32" rx="8" class="flow__task"/><text x="86" y="44" class="flow__txt">Order</text>
    <path d="M154 26 L168 40 L154 54 L140 40 Z" class="flow__gw"/>
    <rect x="188" y="24" width="68" height="32" rx="8" class="flow__task flow__task--on"/><text x="222" y="44" class="flow__txt">Charge fee</text>
    <path d="M290 26 L304 40 L290 54 L276 40 Z" class="flow__gw"/>
    <circle cx="336" cy="40" r="8" class="flow__ev flow__ev--end"/>
    <circle r="4.5" class="flow__token"><animateMotion dur="4.5s" repeatCount="indefinite" path="M14 40 H86 H154 H222 H290 H336"/></circle>
  </svg>`;
}

function hero(): string {
  return `
  <section class="section section--hero" id="top" aria-label="Introduction">
    <div class="bento bento--hero">
      <article class="tile tile--ink tile--hero reveal">
        <span class="pill pill--dark"><span class="pulse"></span>Backend engineer · Baku</span>
        <div>
          <h1 class="hero__name">Nicat<br>Samadov</h1>
          <p class="hero__lead">I build the backend behind banking cards — Java, Spring Boot and Camunda workflows, running in production.</p>
          <div class="hero__actions">
            <a href="#work" class="btn btn--lime">See my work</a>
            <a href="#contact" class="btn btn--ghost-dark">Get in touch</a>
          </div>
        </div>
      </article>

      <article class="tile tile--lime tile--now reveal">
        <div class="tile__row"><span class="label label--dark">Now</span><span class="tile__meta">since Mar 2026</span></div>
        <div>
          <h2 class="now__company">ABB Bank</h2>
          <p class="now__role">Junior Backend Developer · Card Tribe</p>
        </div>
      </article>

      <article class="tile tile--stat reveal">
        <span class="label">Years shipping backends</span>
        <div class="stat"><span class="stat__num">${yearsShipping()}</span><span class="stat__unit">yrs</span></div>
      </article>

      <article class="tile tile--lavender tile--place reveal">
        <span class="label label--violet">Based in</span>
        <div><strong class="place">Baku</strong><span class="place__sub">Azerbaijan · GMT+4</span></div>
        <span class="beacon" aria-hidden="true"></span>
      </article>

      <article class="tile tile--flow reveal">
        <div class="tile__row"><span class="label">What I build</span><span class="tile__meta mono">card-issuance.bpmn</span></div>
        ${flow()}
        <p class="tile__note">Long-running business workflows that survive restarts and never charge twice.</p>
      </article>

      <article class="tile tile--stackmini reveal">
        <span class="label">Daily stack</span>
        ${chips(['Java 17', 'Spring Boot', 'Camunda', 'Kafka', 'PostgreSQL', 'OpenShift', 'Docker'])}
      </article>
    </div>
  </section>`;
}

function head(label: string, title: string, id: string): string {
  return `<div class="head reveal"><span class="label">${label}</span><h2 id="${id}-title">${title}</h2></div>`;
}

function work(): string {
  const c = data.current;
  return `
  <section class="section" id="work" aria-labelledby="work-title">
    ${head('Experience', 'Where I’ve built things', 'work')}
    <div class="bento bento--work">
      <article class="tile tile--current reveal">
        <div class="current__side">
          <div class="tile__row"><span class="label label--dark">Current role</span><span class="tile__meta">${c.period}</span></div>
          <h3 class="current__company">${c.company}</h3>
          <p class="current__role">${c.role} · ${c.team}</p>
          <p class="current__summary">${c.summary}</p>
          ${chips(c.tags, 'chips chips--dark')}
        </div>
        <ul class="current__points">
          ${c.points.map((p, i) => `<li><span class="current__idx">0${i + 1}</span><span>${p}</span></li>`).join('')}
        </ul>
      </article>
      ${data.jobs.map(j => `
        <article class="tile tile--job reveal">
          <div class="tile__row"><span class="label">${j.context}</span><span class="tile__meta">${j.period}</span></div>
          <h3 class="job__company">${j.company}</h3>
          <p class="job__role">${j.role}</p>
          <p class="job__summary">${j.summary}</p>
          <ul class="job__points">${j.points.map(p => `<li>${p}</li>`).join('')}</ul>
          ${chips(j.tags)}
        </article>`).join('')}
    </div>
  </section>`;
}

function project(): string {
  const p = data.project;
  return `
  <section class="section" id="project" aria-labelledby="project-title">
    ${head('Selected project', 'Case study', 'project')}
    <div class="bento bento--project">
      <article class="tile tile--ink tile--projmain reveal">
        <div class="tile__row"><span class="label label--muted">${p.tagline}</span><a class="link-lime" href="${p.link}" target="_blank" rel="noopener noreferrer">Live site ${arrow}</a></div>
        <h3 class="proj__name">${p.name}</h3>
        ${chips(p.stack, 'chips chips--ink')}
      </article>
      <article class="tile reveal"><span class="label">Problem</span><p class="tile__text">${p.problem}</p></article>
      <article class="tile reveal"><span class="label">What I built</span><p class="tile__text">${p.built}</p></article>
      <article class="tile tile--lime reveal">
        <span class="label label--dark">Outcome</span>
        <ul class="checks">${p.outcomes.map(o => `<li>${o}</li>`).join('')}</ul>
      </article>
    </div>
  </section>`;
}

function stack(): string {
  return `
  <section class="section" id="stack" aria-labelledby="stack-title">
    ${head('Toolbox', 'Stack I work with', 'stack')}
    <div class="bento bento--stack">
      ${data.stack.map(g => `
        <article class="tile reveal">
          <div class="tile__row"><span class="label">${g.label}</span><span class="stack__icon" aria-hidden="true">${g.icon}</span></div>
          ${chips(g.items)}
        </article>`).join('')}
    </div>
  </section>`;
}

function about(): string {
  return `
  <section class="section" id="about" aria-labelledby="about-title">
    ${head('About', 'The short version', 'about')}
    <div class="bento bento--about">
      <article class="tile tile--about reveal">
        <p class="about__big">I like the unglamorous parts of software: the payment that must not be charged twice, the workflow that must survive a restart, the deploy that must not wake anyone up.</p>
        <p class="tile__text">Today I work on card products at <strong>ABB Bank</strong>, where business processes run as BPMN workflows across Spring Boot microservices. Before that I owned backends end to end at startups — schemas, batch jobs, S3 and SES, Docker and Nginx. Alongside work I’m doing an MBA, because good systems start with understanding the business they serve.</p>
      </article>
      ${data.education.map((e, i) => `
        <article class="tile ${i === 0 ? 'tile--lavender' : ''} reveal">
          <div class="tile__row"><span class="label ${i === 0 ? 'label--violet' : ''}">${i < 2 ? 'Education' : 'Training'}</span><span class="tile__meta">${e.period}</span></div>
          <div><h3 class="edu__title">${e.title}</h3><p class="edu__place">${e.place}</p><p class="edu__note">${e.note}</p></div>
        </article>`).join('')}
      <article class="tile tile--list reveal">
        <span class="label">Certifications</span>${chips(data.certifications)}
        <span class="label label--gap">Languages</span>${chips(data.languages)}
      </article>
    </div>
  </section>`;
}

function contact(): string {
  return `
  <section class="section" id="contact" aria-labelledby="contact-title">
    <div class="bento bento--contact">
      <article class="tile tile--violet tile--contact reveal">
        <span class="label label--light">Contact</span>
        <h2 id="contact-title" class="contact__title">Let’s build something reliable.</h2>
        <p class="contact__sub">Open to conversations about backend engineering, fintech and workflow automation.</p>
        <button class="email" id="copy-email" type="button" data-email="${data.email}">
          <span>${data.email}</span><span class="email__hint" id="copy-hint">Copy</span>
        </button>
      </article>
      <a class="tile tile--link reveal" href="${data.linkedin}" target="_blank" rel="noopener noreferrer">
        <span class="label">LinkedIn</span><span class="link__big">nicatsamadov ${arrow}</span>
      </a>
      <a class="tile tile--link tile--ink reveal" href="${data.github}" target="_blank" rel="noopener noreferrer">
        <span class="label label--muted">GitHub</span><span class="link__big">nicatsemedov777 ${arrow}</span>
      </a>
    </div>
  </section>`;
}

function footer(): string {
  return `
  <footer class="footer">
    <span>© ${new Date().getFullYear()} ${data.name}</span>
    <span>Built with TypeScript + Vite · Netlify</span>
  </footer>`;
}

function init(): void {
  const app = document.querySelector<HTMLDivElement>('#app')!;
  app.innerHTML = `${nav()}<main class="wrap">${hero()}${work()}${project()}${stack()}${about()}${contact()}${footer()}</main>`;

  // Nav state + active section
  const navEl = document.getElementById('nav')!;
  const links = Array.from(document.querySelectorAll<HTMLAnchorElement>('#nav-links a'));
  const tracked = links
    .map(link => ({ link, section: document.getElementById(link.hash.slice(1)) }))
    .filter((t): t is { link: HTMLAnchorElement; section: HTMLElement } => t.section !== null);
  const onScroll = () => {
    navEl.classList.toggle('is-scrolled', window.scrollY > 12);
    let current: HTMLAnchorElement | null = null;
    for (const t of tracked) {
      if (t.section.getBoundingClientRect().top <= window.innerHeight * 0.4) current = t.link;
    }
    const contact = document.getElementById('contact')!;
    if (contact.getBoundingClientRect().top <= window.innerHeight * 0.6) current = null;
    links.forEach(l => l.classList.toggle('is-active', l === current));
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Reveal on scroll: a plain position check on load, scroll and resize,
  // so no content can stay hidden if an observer never fires.
  let pending = Array.from(document.querySelectorAll('.reveal'));
  const revealVisible = () => {
    const limit = window.innerHeight * 0.92;
    pending = pending.filter(el => {
      if (el.getBoundingClientRect().top < limit) {
        el.classList.add('is-visible');
        return false;
      }
      return true;
    });
    if (!pending.length) {
      window.removeEventListener('scroll', revealVisible);
      window.removeEventListener('resize', revealVisible);
    }
  };
  window.addEventListener('scroll', revealVisible, { passive: true });
  window.addEventListener('resize', revealVisible);
  revealVisible();

  // Tile spotlight
  document.querySelectorAll<HTMLElement>('.tile').forEach(tile => {
    tile.addEventListener('pointermove', e => {
      const r = tile.getBoundingClientRect();
      tile.style.setProperty('--x', `${e.clientX - r.left}px`);
      tile.style.setProperty('--y', `${e.clientY - r.top}px`);
    });
  });

  // Copy email
  const copyBtn = document.getElementById('copy-email') as HTMLButtonElement;
  const hint = document.getElementById('copy-hint')!;
  copyBtn.addEventListener('click', async () => {
    const email = copyBtn.dataset.email ?? '';
    try {
      await navigator.clipboard.writeText(email);
      hint.textContent = 'Copied ✓';
    } catch {
      window.location.href = `mailto:${email}`;
    }
    setTimeout(() => { hint.textContent = 'Copy'; }, 1800);
  });
}

document.addEventListener('DOMContentLoaded', init);
