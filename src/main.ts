import './style.css'

interface Experience {
  role: string;
  company: string;
  context: string;
  period: string;
  current?: boolean;
  summary: string;
  points: string[];
  tags: string[];
}

interface Pillar {
  index: string;
  title: string;
  text: string;
}

interface StackGroup {
  label: string;
  items: string[];
}

const data = {
  name: 'Nicat Samadov',
  role: 'Backend Engineer',
  location: 'Baku, Azerbaijan',
  email: 'nijatsmdov@gmail.com',
  github: 'https://github.com/nicatsemedov777',
  linkedin: 'https://www.linkedin.com/in/nicatsamadov/',

  pillars: [
    {
      index: '01',
      title: 'Workflow orchestration',
      text: 'Long-running business processes modelled as Camunda BPMN — versioned, observable, and able to survive a restart halfway through.'
    },
    {
      index: '02',
      title: 'Microservices & APIs',
      text: 'Java / Spring Boot services with clear boundaries, clean REST contracts, sensible persistence and messaging between them.'
    },
    {
      index: '03',
      title: 'Delivery & operations',
      text: 'Docker, CI/CD pipelines, Nginx and OpenShift — I care about how code reaches production, not only how it is written.'
    }
  ] as Pillar[],

  experience: [
    {
      role: 'Junior Backend Developer',
      company: 'ABB Bank',
      context: 'Card Tribe',
      period: 'Mar 2026 — Present',
      current: true,
      summary: 'Building the backend behind the bank’s card products — from the moment a customer orders a card to the moment it is personalized and handed over.',
      points: [
        'Develop Java / Spring Boot microservices for card ordering, issuance and personalization.',
        'Model and automate card business processes as Camunda BPMN workflows, including versioned process rollouts.',
        'Integrate card fee payments — cash, non-cash, terminal and mobile pay — with the bank’s shared payment component via asynchronous message correlation.',
        'Ship through GitLab CI to OpenShift, behind SonarQube quality gates, with Grafana and Dynatrace monitoring.'
      ],
      tags: ['Java', 'Spring Boot', 'Camunda BPMN', 'Microservices', 'OpenShift', 'GitLab CI']
    },
    {
      role: 'Backend Developer',
      company: 'Birainy',
      context: 'Product startup',
      period: 'Apr 2025 — Oct 2025',
      summary: 'Owned the server side of the platform: infrastructure, deployment and the services running on it.',
      points: [
        'Led the domain migration and server-side deployment on Ubuntu.',
        'Set up Nginx as a reverse proxy, with Cloudflare DNS and SSL in front.',
        'Ran Spring Boot, Angular / Vite, PostgreSQL and WebSocket services in production.',
        'Automated CI/CD for the dockerized microservices, keeping releases stable and real-time features up.'
      ],
      tags: ['Spring Boot', 'Docker', 'Nginx', 'CI/CD', 'WebSocket']
    },
    {
      role: 'Backend Developer',
      company: 'Phoenixmild Sat',
      context: 'Education platform',
      period: 'Mar 2024 — Feb 2025',
      summary: 'Designed the backend from an empty repository: architecture, database schema and the jobs that keep it running.',
      points: [
        'Designed the full backend architecture and relational data model.',
        'Built bulk user import on Spring Batch, replacing manual onboarding.',
        'Automated email flows with scheduled jobs and AWS SES.',
        'Built S3-based storage and a document / certificate generation module.'
      ],
      tags: ['Spring Batch', 'PostgreSQL', 'AWS S3', 'AWS SES']
    },
    {
      role: 'Backend Developer Intern',
      company: 'Imalionshop',
      context: 'E-commerce startup',
      period: 'Feb 2024 — Apr 2024',
      summary: 'First production codebase — authentication, persistence and notifications.',
      points: [
        'Implemented JWT-based authentication and authorization.',
        'Built data-access features with Spring Data JPA and email notifications.'
      ],
      tags: ['Spring Security', 'JWT', 'JPA']
    },
    {
      role: 'IT Operator',
      company: 'TDS Consulting',
      context: 'Part-time',
      period: 'Jan 2024 — Jun 2025',
      summary: 'Supported and configured business software, wrote user documentation and assisted IT audits and system monitoring.',
      points: [],
      tags: ['Support', 'Documentation', 'Audit']
    }
  ] as Experience[],

  project: {
    name: 'Məhsul-Plus',
    tagline: 'Business management platform',
    link: 'https://mehsulplus.store/',
    problem: 'Small and mid-size businesses ran inventory, sales, warehouse and payments across spreadsheets and disconnected tools.',
    built: 'One backend that brings these operations into a single system — inventory and sales modules, warehouse operations, financial transactions and company payments, behind secure authentication.',
    role: 'Backend developer and system design contributor',
    outcomes: ['Less manual work', 'One source of truth for stock and money', 'Consistent processes across teams'],
    stack: ['Java', 'Spring Boot', 'Spring Data JPA', 'PostgreSQL', 'REST', 'Docker']
  },

  stack: [
    { label: 'Languages & core', items: ['Java 8 / 11 / 17', 'Spring Boot', 'Spring Security', 'Spring Data JPA', 'Hibernate', 'Spring WebFlux', 'Spring Batch'] },
    { label: 'Architecture', items: ['Microservices', 'REST API design', 'Camunda BPMN', 'Apache Kafka', 'OAuth2 / JWT'] },
    { label: 'Data', items: ['PostgreSQL', 'Redis', 'Cassandra', 'Liquibase'] },
    { label: 'Delivery', items: ['Docker', 'OpenShift', 'GitLab CI', 'Nginx', 'Git', 'Makefile'] },
    { label: 'Quality & observability', items: ['JUnit', 'SonarQube', 'Prometheus', 'Grafana', 'Dynatrace'] },
    { label: 'Cloud', items: ['AWS S3', 'AWS SES', 'DigitalOcean', 'Cloudflare'] }
  ] as StackGroup[],

  education: [
    { title: 'MBA', place: 'Baku Eurasian University', period: '2025 — 2027', note: 'In progress — learning the business side of the systems I build.' },
    { title: 'BSc, Computer Science', place: 'Academy of Public Administration under the President of the Republic of Azerbaijan', period: '2021 — 2025', note: 'Major in Programming. Thesis on intelligent software solutions and automation tools.' },
    { title: 'Backend Programming', place: 'IKT Lab · Technest Scholarship', period: '2023', note: 'Java SE & EE, backend fundamentals and advanced modules.' }
  ],

  certifications: ['IELTS (IDP)', 'Programming Diploma — Ministry of Digital Development', 'HackerRank — Java'],
  languages: ['Azerbaijani', 'English', 'Turkish']
};

const arrow = `<svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M4 12L12 4M6 4h6v6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

function nav(): string {
  return `
  <header class="nav" id="nav">
    <div class="wrap nav__inner">
      <a href="#top" class="brand" aria-label="Home"><span class="brand__mark">ns</span><span class="brand__slash">/</span><span class="brand__name">nicat.samadov</span></a>
      <nav aria-label="Primary">
        <ul class="nav__links" id="nav-links">
          <li><a href="#work">Experience</a></li>
          <li><a href="#project">Project</a></li>
          <li><a href="#stack">Stack</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#contact" class="nav__cta">Contact</a></li>
        </ul>
      </nav>
      <button class="nav__toggle" id="nav-toggle" aria-label="Toggle menu" aria-expanded="false" aria-controls="nav-links"><span></span><span></span></button>
    </div>
  </header>`;
}

function flowDiagram(): string {
  // A small BPMN-style card issuance flow — the kind of process I work on.
  return `
  <figure class="flow" aria-label="Simplified card issuance workflow">
    <figcaption class="flow__head"><span class="dot"></span><span class="dot"></span><span class="dot"></span><span class="flow__title">card-issuance.bpmn</span><span class="flow__state">running</span></figcaption>
    <svg viewBox="0 0 520 210" class="flow__svg" role="img" aria-hidden="true">
      <defs>
        <marker id="ah" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L8 4L0 8z" class="flow__arrowhead"/></marker>
      </defs>
      <path class="flow__line" d="M40 70 H90" marker-end="url(#ah)"/>
      <path class="flow__line" d="M172 70 H212" marker-end="url(#ah)"/>
      <path class="flow__line" d="M254 70 H294" marker-end="url(#ah)"/>
      <path class="flow__line" d="M376 70 H411" marker-end="url(#ah)"/>
      <path class="flow__line" d="M453 70 H480" marker-end="url(#ah)"/>
      <path class="flow__line flow__line--dim" d="M234 90 V150 H294" marker-end="url(#ah)"/>
      <path class="flow__line flow__line--dim" d="M376 150 H433 V92" marker-end="url(#ah)"/>

      <circle cx="28" cy="70" r="12" class="flow__event"/>
      <rect x="92" y="48" width="80" height="44" rx="8" class="flow__task"/>
      <text x="132" y="74" class="flow__label">Order</text>
      <path d="M234 50 L254 70 L234 90 L214 70 Z" class="flow__gateway"/>
      <text x="234" y="74" class="flow__label flow__label--sm">×</text>
      <rect x="296" y="48" width="80" height="44" rx="8" class="flow__task flow__task--active"/>
      <text x="336" y="74" class="flow__label">Charge fee</text>
      <rect x="296" y="128" width="80" height="44" rx="8" class="flow__task"/>
      <text x="336" y="154" class="flow__label">Free card</text>
      <path d="M433 50 L453 70 L433 90 L413 70 Z" class="flow__gateway"/>
      <text x="433" y="74" class="flow__label flow__label--sm">+</text>
      <circle cx="494" cy="70" r="12" class="flow__event flow__event--end"/>
      <text x="494" y="104" class="flow__caption">issued</text>
      <text x="28" y="104" class="flow__caption">start</text>

      <circle r="5" class="flow__token">
        <animateMotion dur="5s" repeatCount="indefinite" path="M28 70 H132 H234 H336 H433 H494"/>
      </circle>
    </svg>
    <div class="flow__log" aria-hidden="true">
      <code><span class="t">12:04:11</span> <span class="ok">✓</span> fee.paid · correlated</code>
      <code><span class="t">12:04:12</span> <span class="ok">✓</span> personalization.requested</code>
      <code><span class="t">12:04:12</span> <span class="run">●</span> awaiting card.ready …</code>
    </div>
  </figure>`;
}

function hero(): string {
  return `
  <section class="hero" id="top">
    <div class="wrap hero__grid">
      <div class="hero__copy">
        <p class="eyebrow reveal"><span class="pulse"></span>Currently at ABB Bank · Card Tribe</p>
        <h1 class="hero__title reveal">${data.name}</h1>
        <p class="hero__lead reveal">Backend engineer building the systems behind <em>banking cards</em> — Java, Spring and Camunda, running in production.</p>
        <p class="hero__sub reveal">I turn messy business processes into services and workflows that are boring in the best way: predictable, observable and hard to break.</p>
        <div class="hero__actions reveal">
          <a href="#work" class="btn btn--primary">See my work</a>
          <a href="mailto:${data.email}" class="btn btn--ghost">${data.email}</a>
        </div>
        <ul class="hero__meta reveal">
          <li><span>based</span>${data.location}</li>
          <li><span>focus</span>card issuance & payment workflows</li>
          <li><span>since</span>2024, shipping backends</li>
        </ul>
      </div>
      <div class="hero__visual reveal">${flowDiagram()}</div>
    </div>
  </section>`;
}

function pillars(): string {
  return `
  <section class="section section--tight">
    <div class="wrap pillars">
      ${data.pillars.map(p => `
        <article class="pillar reveal">
          <span class="pillar__idx">${p.index}</span>
          <h3>${p.title}</h3>
          <p>${p.text}</p>
        </article>`).join('')}
    </div>
  </section>`;
}

function sectionHead(kicker: string, title: string, id: string): string {
  return `<div class="section__head reveal"><span class="kicker">${kicker}</span><h2 id="${id}-title">${title}</h2></div>`;
}

function experience(): string {
  return `
  <section class="section" id="work" aria-labelledby="work-title">
    <div class="wrap">
      ${sectionHead('// experience', 'Where I’ve built things', 'work')}
      <ol class="timeline">
        ${data.experience.map(e => `
          <li class="job reveal ${e.current ? 'job--current' : ''}">
            <div class="job__when">
              <span class="job__period">${e.period}</span>
              ${e.current ? '<span class="badge">Now</span>' : ''}
            </div>
            <div class="job__body">
              <h3 class="job__role">${e.role} <span class="job__at">@ ${e.company}</span></h3>
              <p class="job__context">${e.context}</p>
              <p class="job__summary">${e.summary}</p>
              ${e.points.length ? `<ul class="job__points">${e.points.map(p => `<li>${p}</li>`).join('')}</ul>` : ''}
              <ul class="tags">${e.tags.map(t => `<li>${t}</li>`).join('')}</ul>
            </div>
          </li>`).join('')}
      </ol>
    </div>
  </section>`;
}

function project(): string {
  const p = data.project;
  return `
  <section class="section" id="project" aria-labelledby="project-title">
    <div class="wrap">
      ${sectionHead('// selected project', 'Case study', 'project')}
      <article class="case reveal">
        <div class="case__top">
          <div>
            <h3 class="case__name">${p.name}</h3>
            <p class="case__tagline">${p.tagline}</p>
          </div>
          <a class="btn btn--ghost btn--sm" href="${p.link}" target="_blank" rel="noopener noreferrer">Visit live site ${arrow}</a>
        </div>
        <div class="case__grid">
          <div class="case__block"><span class="kicker">problem</span><p>${p.problem}</p></div>
          <div class="case__block"><span class="kicker">what I built</span><p>${p.built}</p></div>
          <div class="case__block"><span class="kicker">role</span><p>${p.role}</p></div>
          <div class="case__block"><span class="kicker">outcome</span><ul class="checks">${p.outcomes.map(o => `<li>${o}</li>`).join('')}</ul></div>
        </div>
        <ul class="tags">${p.stack.map(t => `<li>${t}</li>`).join('')}</ul>
      </article>
    </div>
  </section>`;
}

function stack(): string {
  return `
  <section class="section" id="stack" aria-labelledby="stack-title">
    <div class="wrap">
      ${sectionHead('// toolbox', 'Stack I work with', 'stack')}
      <div class="stack">
        ${data.stack.map(g => `
          <div class="stack__group reveal">
            <h3>${g.label}</h3>
            <ul class="tags tags--plain">${g.items.map(i => `<li>${i}</li>`).join('')}</ul>
          </div>`).join('')}
      </div>
    </div>
  </section>`;
}

function about(): string {
  return `
  <section class="section" id="about" aria-labelledby="about-title">
    <div class="wrap about">
      <div>
        ${sectionHead('// about', 'The short version', 'about')}
        <div class="about__text reveal">
          <p>I’m a backend engineer from Baku who likes the unglamorous parts of software: the payment that must not be charged twice, the workflow that must survive a restart, the deploy that must not wake anyone up.</p>
          <p>Today I work on card products at <strong>ABB Bank</strong>, where business processes run as BPMN workflows across Spring Boot microservices. Before that I owned backends end to end at startups — designing schemas, writing batch jobs, wiring S3 and SES, and putting it all behind Docker and Nginx.</p>
          <p>Alongside work I’m doing an MBA, because good systems start with understanding the business they serve.</p>
        </div>
      </div>
      <aside class="about__side reveal">
        ${data.education.map(e => `
          <div class="edu">
            <div class="edu__top"><h3>${e.title}</h3><span>${e.period}</span></div>
            <p class="edu__place">${e.place}</p>
            <p class="edu__note">${e.note}</p>
          </div>`).join('')}
        <div class="edu edu--inline">
          <h3>Certifications</h3>
          <ul class="tags tags--plain">${data.certifications.map(c => `<li>${c}</li>`).join('')}</ul>
        </div>
        <div class="edu edu--inline">
          <h3>Languages</h3>
          <ul class="tags tags--plain">${data.languages.map(l => `<li>${l}</li>`).join('')}</ul>
        </div>
      </aside>
    </div>
  </section>`;
}

function contact(): string {
  return `
  <section class="section contact" id="contact" aria-labelledby="contact-title">
    <div class="wrap">
      <div class="contact__card reveal">
        <span class="kicker">// contact</span>
        <h2 id="contact-title">Let’s build something reliable.</h2>
        <p>Open to conversations about backend engineering, fintech and workflow automation.</p>
        <div class="contact__row">
          <button class="email" id="copy-email" type="button" data-email="${data.email}">
            <span class="email__addr">${data.email}</span>
            <span class="email__hint" id="copy-hint">copy</span>
          </button>
          <a class="btn btn--ghost" href="${data.linkedin}" target="_blank" rel="noopener noreferrer">LinkedIn ${arrow}</a>
          <a class="btn btn--ghost" href="${data.github}" target="_blank" rel="noopener noreferrer">GitHub ${arrow}</a>
        </div>
      </div>
    </div>
  </section>`;
}

function footer(): string {
  return `
  <footer class="footer">
    <div class="wrap footer__inner">
      <span>© ${new Date().getFullYear()} ${data.name}</span>
      <span class="mono">built with TypeScript + Vite · deployed on Netlify</span>
    </div>
  </footer>`;
}

function init(): void {
  const app = document.querySelector<HTMLDivElement>('#app')!;
  app.innerHTML = `${nav()}<main>${hero()}${pillars()}${experience()}${project()}${stack()}${about()}${contact()}</main>${footer()}`;

  // Mobile menu
  const toggle = document.getElementById('nav-toggle')!;
  const links = document.getElementById('nav-links')!;
  toggle.addEventListener('click', () => {
    const open = links.classList.toggle('is-open');
    toggle.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
  });
  links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    links.classList.remove('is-open');
    toggle.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
  }));

  // Nav background + active section highlight on scroll
  const navEl = document.getElementById('nav')!;
  const navLinks = Array.from(links.querySelectorAll<HTMLAnchorElement>('a[href^="#"]'));
  const tracked = navLinks
    .map(link => ({ link, section: document.getElementById(link.hash.slice(1)) }))
    .filter((t): t is { link: HTMLAnchorElement; section: HTMLElement } => t.section !== null);
  const onScroll = () => {
    navEl.classList.toggle('is-scrolled', window.scrollY > 12);
    const atBottom = window.innerHeight + window.scrollY >= document.body.scrollHeight - 4;
    let current: HTMLAnchorElement | null = null;
    for (const t of tracked) {
      if (t.section.getBoundingClientRect().top <= window.innerHeight * 0.4) current = t.link;
    }
    if (atBottom && tracked.length) current = tracked[tracked.length - 1].link;
    navLinks.forEach(l => l.classList.toggle('is-active', l === current));
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Reveal on scroll
  const reveal = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        reveal.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(el => reveal.observe(el));

  // Spotlight that follows the cursor
  const root = document.documentElement;
  window.addEventListener('pointermove', e => {
    root.style.setProperty('--mx', `${e.clientX}px`);
    root.style.setProperty('--my', `${e.clientY}px`);
  }, { passive: true });

  // Copy email
  const copyBtn = document.getElementById('copy-email') as HTMLButtonElement;
  const hint = document.getElementById('copy-hint')!;
  copyBtn.addEventListener('click', async () => {
    const email = copyBtn.dataset.email ?? '';
    try {
      await navigator.clipboard.writeText(email);
      hint.textContent = 'copied ✓';
    } catch {
      window.location.href = `mailto:${email}`;
    }
    setTimeout(() => { hint.textContent = 'copy'; }, 1800);
  });
}

document.addEventListener('DOMContentLoaded', init);
