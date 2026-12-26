/* Builds the page from portfolio.js (same data as portfolio.json). */
(function () {
  const data = window.PORTFOLIO_DATA;
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const { config, profile, about, experience, projects, education } = data;

  const icon = (paths, size = 18) =>
    `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;
  const icons = {
    sun: icon('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>'),
    moon: icon('<path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8z"/>'),
    menu: icon('<path d="M4 7h16M4 12h16M4 17h16"/>'),
    close: icon('<path d="M6 6l12 12M18 6L6 18"/>'),
    download: icon('<path d="M12 4v11M7 11l5 5 5-5M5 20h14"/>'),
    external: icon('<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>')
  };
  const newTab = 'target="_blank" rel="noopener"';

  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  function formatDate(value) {
    const match = /^(\d{4})-(\d{2})$/.exec(value || '');
    return match ? `${months[Number(match[2]) - 1]} ${match[1]}` : value;
  }

  function yearsSince(date) {
    const start = new Date(date);
    const now = new Date();
    const beforeAnniversary = now.getMonth() < start.getMonth()
      || (now.getMonth() === start.getMonth() && now.getDate() < start.getDate());
    return now.getFullYear() - start.getFullYear() - (beforeAnniversary ? 1 : 0);
  }

  // ---------- Header ----------
  function renderHeader() {
    const nav = $('#site-nav');
    const menuBtn = $('#mobile-nav-toggle');
    const themeBtn = $('#theme-toggle-btn');
    const root = document.documentElement;

    nav.innerHTML = ['About', 'Experience', 'Projects', 'Education', 'Contact']
      .map(name => `<a href="#${name.toLowerCase()}">${name}</a>`).join('');

    const setMenu = open => {
      nav.classList.toggle('open', open);
      menuBtn.setAttribute('aria-expanded', String(open));
      menuBtn.innerHTML = open ? icons.close : icons.menu;
    };
    setMenu(false);
    menuBtn.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
    nav.addEventListener('click', event => { if (event.target.closest('a')) setMenu(false); });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && nav.classList.contains('open')) {
        setMenu(false);
        menuBtn.focus();
      }
    });

    const paintTheme = () => {
      const light = root.classList.contains('theme-light');
      themeBtn.innerHTML = light ? icons.moon : icons.sun;
      themeBtn.setAttribute('aria-label', light ? 'Switch to dark theme' : 'Switch to light theme');
    };
    let saved = null;
    try { saved = localStorage.getItem('theme'); } catch (e) { /* storage blocked */ }
    root.classList.toggle('theme-light', (saved || config.defaultTheme) === 'light');
    paintTheme();
    themeBtn.addEventListener('click', () => {
      const light = root.classList.toggle('theme-light');
      try { localStorage.setItem('theme', light ? 'light' : 'dark'); } catch (e) { /* storage blocked */ }
      paintTheme();
    });
  }

  // ---------- Hero ----------
  function renderHero() {
    const { heroImage, releasePath } = profile;
    const visual = heroImage && heroImage.src
      ? `<figure class="hero-shot">
           <img src="${heroImage.src}" alt="${heroImage.alt}">
           ${heroImage.caption ? `<figcaption>${heroImage.caption}</figcaption>` : ''}
         </figure>`
      : `<figure class="release">
           <figcaption>${releasePath.caption}</figcaption>
           <ol>${releasePath.steps.map(step => `<li><b>${step.name}</b><span>${step.detail}</span></li>`).join('')}</ol>
         </figure>`;

    $('#home').innerHTML = `
      <div class="container hero-grid">
        <div>
          <p class="hero-name"><b>${profile.name}</b><span>${profile.title}, ${yearsSince(profile.careerStartDate)}+ years</span></p>
          <h1>${profile.headline}</h1>
          <p class="hero-sub">${profile.subtitle}</p>
          <div class="actions">
            <a class="btn btn-primary" href="#contact">Contact me</a>
            <a class="btn" href="${profile.resumeUrl}" ${newTab}>${icons.download}Download CV</a>
          </div>
        </div>
        ${visual}
      </div>`;
  }

  // ---------- About ----------
  function renderAbout() {
    $('#about').innerHTML = `
      <div class="container">
        <h2>About</h2>
        <div class="about-grid">
          <div class="about-text">
            <img class="portrait" src="${profile.avatar}" alt="${profile.name}" width="112" height="112">
            ${about.bio.split('\n\n').map(text => `<p>${text}</p>`).join('')}
            <p class="meta">${profile.location}<br>${about.languages.map(l => `${l.name} (${l.level.toLowerCase()})`).join(', ')}</p>
          </div>
          <dl class="skills">
            ${about.skills.map(group => `<div><dt>${group.category}</dt><dd>${group.items.join(', ')}</dd></div>`).join('')}
          </dl>
        </div>
      </div>`;
  }

  // ---------- Experience ----------
  function renderExperience() {
    const visibleCount = 3;
    const list = items => `<ul>${items.map(item => `<li>${item}</li>`).join('')}</ul>`;

    $('#experience').innerHTML = `
      <div class="container">
        <h2>Experience</h2>
        <ol class="line">
          ${experience.map(job => {
            const company = job.companyUrl ? `<a href="${job.companyUrl}" ${newTab}>${job.company}</a>` : job.company;
            const rest = job.highlights.slice(visibleCount);
            return `
              <li class="job${job.endDate === 'Present' ? ' current' : ''}">
                <p class="job-date">${[job.startDate, job.endDate].filter(Boolean).map(formatDate).join(' – ')}</p>
                <div class="job-body">
                  <h3>${job.role}</h3>
                  <p class="job-meta">${[company, job.location, job.type].filter(Boolean).join(' · ')}</p>
                  ${list(job.highlights.slice(0, visibleCount))}
                  ${rest.length ? `<details><summary>Show ${rest.length} more</summary>${list(rest)}</details>` : ''}
                  <p class="stack">${job.technologies.join(' · ')}</p>
                </div>
              </li>`;
          }).join('')}
        </ol>
      </div>`;
  }

  // ---------- Projects ----------
  function renderProjects() {
    const filters = { featured: 'Featured', all: 'All', mobile: 'Mobile', web: 'Web' };
    $('#projects').innerHTML = `
      <div class="container">
        <div class="section-head">
          <h2>Projects</h2>
          <div class="filters" role="group" aria-label="Filter projects">
            ${Object.entries(filters).map(([key, label]) => `<button type="button" data-filter="${key}" aria-pressed="${key === 'featured'}">${label}</button>`).join('')}
          </div>
        </div>
        <div class="projects" id="project-list"></div>
      </div>`;

    const listEl = $('#project-list');
    const show = filter => {
      const items = projects.filter(p => filter === 'all' || (filter === 'featured' ? p.featured : p.category.toLowerCase() === filter));
      listEl.classList.toggle('featured', filter === 'featured');
      listEl.innerHTML = items.map(p => `
        <article class="project">
          <h3><button type="button" data-project="${p.id}">${p.title}</button></h3>
          <p>${p.shortDescription}</p>
          <p class="stack">${p.technologies.slice(0, 4).join(' · ')}</p>
        </article>`).join('');
    };
    show('featured');

    $$('[data-filter]').forEach(button => button.addEventListener('click', () => {
      $$('[data-filter]').forEach(other => other.setAttribute('aria-pressed', String(other === button)));
      show(button.dataset.filter);
    }));
    listEl.addEventListener('click', event => {
      const button = event.target.closest('[data-project]');
      if (button) openProject(button.dataset.project);
    });
  }

  // The native dialog keeps focus inside, closes on Escape and returns focus.
  function openProject(id) {
    const project = projects.find(p => p.id === id);
    const modal = $('#project-modal');
    modal.innerHTML = `
      <div class="modal-inner">
        <div class="modal-head">
          <h2 id="modal-title">${project.title}</h2>
          <button class="icon-btn" type="button" data-close aria-label="Close">${icons.close}</button>
        </div>
        <p>${project.longDescription}</p>
        <p class="stack">${project.technologies.join(' · ')}</p>
        ${project.liveUrl || project.githubUrl ? `
          <div class="actions">
            ${project.liveUrl ? `<a class="btn btn-primary" href="${project.liveUrl}" ${newTab}>${icons.external}${/play\.google|apps\.apple/.test(project.liveUrl) ? 'View in app store' : 'Visit site'}</a>` : ''}
            ${project.githubUrl ? `<a class="btn" href="${project.githubUrl}" ${newTab}>${icons.external}Source code</a>` : ''}
          </div>` : ''}
      </div>`;
    modal.showModal();
  }

  function initModal() {
    const modal = $('#project-modal');
    modal.addEventListener('click', event => {
      if (event.target === modal || event.target.closest('[data-close]')) modal.close();
    });
  }

  // ---------- Education ----------
  function renderEducation() {
    $('#education').innerHTML = `
      <div class="container">
        <h2>Education</h2>
        <ul class="education">
          ${education.map(item => `
            <li>
              <p class="job-date">${item.duration.replace(' - ', ' – ')}</p>
              <div>
                <h3>${item.degree}</h3>
                <p class="job-meta">${item.institution}</p>
                <p>${item.details}</p>
              </div>
            </li>`).join('')}
        </ul>
      </div>`;
  }

  // ---------- Contact ----------
  function renderContact() {
    const hasForm = /^https:\/\//.test(config.formEndpoint || '');
    const copyRow = (label, value) => `
      <div class="contact-row">
        <span class="meta">${label}</span>
        <span>${value}</span>
        <button type="button" class="copy" data-copy="${value}" aria-label="Copy ${label.toLowerCase()}">Copy</button>
      </div>`;
    const form = `
      <form id="contact-form" class="form" action="${config.formEndpoint}" method="POST">
        <label>Name<input type="text" name="name" autocomplete="name" required></label>
        <label>Email<input type="email" name="email" autocomplete="email" required></label>
        <label>Message<textarea name="message" rows="5" required></textarea></label>
        <input class="trap" type="text" name="_gotcha" tabindex="-1" autocomplete="off" aria-hidden="true">
        <button class="btn btn-primary" type="submit">Send message</button>
        <p class="form-status" role="status"></p>
      </form>`;
    const emailCta = `
      <div class="email-cta">
        <p>Email is the quickest way to reach me.</p>
        <a class="btn btn-primary" href="mailto:${profile.email}">Send an email</a>
      </div>`;

    $('#contact').innerHTML = `
      <div class="container">
        <h2>Contact</h2>
        <div class="contact-grid">
          <div>
            <p class="contact-intro">I'm open to engineering roles and projects, on-site in Chattogram or remote.</p>
            ${copyRow('Email', profile.email)}
            ${copyRow('Phone', profile.phone)}
            <p class="socials">${profile.socials.map(s => `<a href="${s.url}" ${newTab}>${s.platform}</a>`).join('')}</p>
          </div>
          ${hasForm ? form : emailCta}
        </div>
      </div>`;

    $$('[data-copy]').forEach(button => button.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(button.dataset.copy);
        button.textContent = 'Copied';
      } catch (e) {
        button.textContent = 'Copy failed';
      }
      setTimeout(() => { button.textContent = 'Copy'; }, 2000);
    }));
    if (hasForm) initForm();
  }

  // Reports success only when the form service confirms it.
  function initForm() {
    const form = $('#contact-form');
    const status = $('.form-status', form);
    const submit = $('button[type="submit"]', form);
    form.addEventListener('submit', async event => {
      event.preventDefault();
      submit.disabled = true;
      status.textContent = 'Sending';
      try {
        const response = await fetch(form.action, {
          method: 'POST',
          body: new FormData(form),
          headers: { Accept: 'application/json' }
        });
        if (!response.ok) throw new Error(`Form service answered ${response.status}`);
        form.reset();
        status.textContent = 'Message sent. I will reply by email.';
      } catch (error) {
        console.error(error);
        status.innerHTML = `The message was not sent. Please email <a href="mailto:${profile.email}">${profile.email}</a> instead.`;
      } finally {
        submit.disabled = false;
      }
    });
  }

  // ---------- Footer and active section ----------
  function renderFooter() {
    $('#footer').innerHTML = `
      <div class="container footer-row">
        <span>© ${new Date().getFullYear()} ${profile.name}</span>
        <a href="${profile.resumeUrl}" ${newTab}>Download CV</a>
      </div>`;
  }

  function trackSections() {
    const links = $$('#site-nav a');
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      links.forEach(link => {
        if (link.hash === `#${entry.target.id}`) link.setAttribute('aria-current', 'true');
        else link.removeAttribute('aria-current');
      });
    }), { rootMargin: '-40% 0px -55% 0px' });
    $$('main > section').forEach(section => observer.observe(section));
  }

  renderHeader();
  renderHero();
  renderAbout();
  renderExperience();
  renderProjects();
  renderEducation();
  renderContact();
  renderFooter();
  initModal();
  trackSections();
  if (location.hash.length > 1) document.getElementById(location.hash.slice(1))?.scrollIntoView();
})();
