/* ============================================================
   Render Functions
   Each function returns an HTML string for one section.
   ============================================================ */

/* ── SVG Icons ─────────────────────────────────────────────── */
const ICONS = {
  pin: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0118 0z"/>
    <circle cx="12" cy="10" r="3"/>
  </svg>`,

  mail: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
    <rect width="20" height="16" x="2" y="4" rx="2"/>
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
  </svg>`,

  linkedin: `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6z"/>
    <rect x="2" y="9" width="4" height="12"/>
    <circle cx="4" cy="4" r="2"/>
  </svg>`,

  phone: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 11
      19.79 19.79 0 01.1 2.28 2 2 0 012.08 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81
      a2 2 0 01-.45 2.11L6.91 7.91a16 16 0 006.14 6.14l1.27-1.27a2 2 0 012.11-.45
      c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
  </svg>`,

  medium: `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M13.54 12a6.8 6.8 0 01-6.77 6.82A6.8 6.8 0 010 12a6.8 6.8 0 016.77-6.82
      A6.8 6.8 0 0113.54 12zm7.42 0c0 3.54-1.51 6.42-3.38 6.42-1.87 0-3.39-2.88-3.39-6.42
      s1.52-6.42 3.39-6.42 3.38 2.88 3.38 6.42M24 12c0 3.17-.53 5.75-1.19 5.75
      -.66 0-1.19-2.58-1.19-5.75s.53-5.75 1.19-5.75C23.47 6.25 24 8.83 24 12z"/>
  </svg>`,
};

/* ── Hero ──────────────────────────────────────────────────── */
function renderHero() {
  return `
<section id="hero" class="hero">
  <div class="hero-inner">
    <p class="hero-greeting">Hello, I&apos;m</p>
    <h1 class="hero-name">${PROFILE.name}</h1>
    <p class="hero-title">${PROFILE.title}</p>
    <p class="hero-location">
      ${ICONS.pin}
      ${PROFILE.location}
    </p>
    <div class="hero-cta">
      <a href="#contact" class="btn btn-primary">Get in touch</a>
      <a href="${PROFILE.linkedin}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost">
        LinkedIn
      </a>
    </div>
  </div>
</section>`;
}

/* ── About ─────────────────────────────────────────────────── */
function renderAbout() {
  return `
<section id="about" class="section-wrap section-wrap--alt">
  <div class="container">
    <span class="eyebrow">About</span>
    <h2 class="section-heading">Who I am</h2>
    <p class="about-text reveal">${PROFILE.about}</p>
  </div>
</section>`;
}

/* ── Experience ────────────────────────────────────────────── */
function renderExperience() {
  const items = PROFILE.experience.map((e) => `
    <div class="timeline-item reveal">
      <p class="timeline-company">
        ${e.company}
        <span class="timeline-location">&nbsp;&middot;&nbsp;${e.location}</span>
      </p>
      <p class="timeline-role">${e.role}</p>
      <p class="timeline-period">${e.period}</p>
      ${e.description ? `<p class="timeline-desc">${e.description}</p>` : ''}
    </div>`).join('');

  return `
<section id="experience" class="section-wrap">
  <div class="container">
    <span class="eyebrow">Experience</span>
    <h2 class="section-heading">Where I&apos;ve worked</h2>
    <div class="timeline">${items}</div>
  </div>
</section>`;
}

/* ── Education ─────────────────────────────────────────────── */
function renderEducation() {
  const cards = PROFILE.education.map((e) => `
    <div class="edu-card reveal">
      <div>
        <p class="edu-school">${e.school}</p>
        <p class="edu-degree">${e.degree}</p>
      </div>
      <p class="edu-period">${e.period}</p>
    </div>`).join('');

  return `
<section id="education" class="section-wrap section-wrap--alt">
  <div class="container">
    <span class="eyebrow">Education</span>
    <h2 class="section-heading">Academic background</h2>
    <div class="edu-list">${cards}</div>
  </div>
</section>`;
}

/* ── Skills ────────────────────────────────────────────────── */
function renderSkills() {
  const groups = Object.entries(PROFILE.skills).map(([label, tags]) => `
    <div class="skill-group reveal">
      <p class="skill-group-label">${label}</p>
      <div class="skill-tags">
        ${tags.map((t) => `<span class="tag">${t}</span>`).join('')}
      </div>
    </div>`).join('');

  const langs = PROFILE.languages.map((l) => `
    <div class="lang-item">
      <span class="lang-name">${l.name}</span>
      <span class="lang-level">${l.level}</span>
    </div>`).join('');

  return `
<section id="skills" class="section-wrap">
  <div class="container">
    <span class="eyebrow">Skills</span>
    <h2 class="section-heading">What I work with</h2>
    <div class="skills-grid">${groups}</div>
    <p class="skill-group-label reveal">Languages</p>
    <div class="lang-list reveal">${langs}</div>
  </div>
</section>`;
}

/* ── Contact ───────────────────────────────────────────────── */
function renderContact() {
  const items = [
    {
      icon:     ICONS.mail,
      label:    'Email',
      value:    PROFILE.email,
      href:     `mailto:${PROFILE.email}`,
      external: false,
    },
    {
      icon:     ICONS.linkedin,
      label:    'LinkedIn',
      value:    '/in/jahidhasanpolash',
      href:     PROFILE.linkedin,
      external: true,
    },
    {
      icon:     ICONS.medium,
      label:    'Blog — Medium',
      value:    '@jahidhasanpolash',
      href:     PROFILE.medium,
      external: true,
    },
  ];

  const cards = items.map((item) => `
    <a href="${item.href}"
       ${item.external ? 'target="_blank" rel="noopener noreferrer"' : ''}
       class="contact-card reveal">
      <span class="contact-icon">${item.icon}</span>
      <div>
        <p class="contact-label">${item.label}</p>
        <p class="contact-value">${item.value}</p>
      </div>
    </a>`).join('');

  return `
<section id="contact" class="section-wrap section-wrap--alt">
  <div class="container">
    <span class="eyebrow">Contact</span>
    <h2 class="section-heading">Get in touch</h2>
    <p class="contact-intro reveal">
      Whether you have a question, a project idea, or just want to say hello —
      my inbox is always open.
    </p>
    <div class="contact-grid">${cards}</div>
  </div>
</section>`;
}
