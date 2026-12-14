
const portfolioData = {
  name: 'Paul Ian S. Docot',
  role: 'Computer Science Student',
  intro: 'A Computer Science student, builder, and relentless learner. I spend my time writing code, developing hands-on software projects, and testing my skills in competitions—always pushing to make every build cleaner and smarter than the last.',
  avatar: 'images/me.png', // Put your background-removed PNG in images/me.png

  vision: 'I want to build technology that makes everyday life simpler, kinder, and more accessible.',
  visionText: 'I want to build software that solves real bottlenecks—turning messy, everyday workflows into simple tools people actually enjoy using.',

  projects: [
    {
      title: 'BicolDrive',
      desc: 'A responsive vehicle rental web app with live fleet filtering, automatic cost and VAT calculation, and local booking management.',
      tags: ['HTML', 'JavaScript', 'CSS'],
      link: 'https://bicoldrive.papapolisgwapo.workers.dev',
      img: 'Gemini_Generated_Image_3kbdw43kbdw43kbd.jpeg',
    },
    {
      title: 'Studee a Study Buddy Bot',
      desc: 'A chatbot that quizzes you on lecture notes and tracks your progress.',
      tags: ['Python', 'AI'],
      link: 'https://studee.papapolisgwapo.workers.dev/#home',
      img: 'Gemini_Generated_Image_rzsgt6rzsgt6rzsg.jpeg',
    },
    {
      title: 'ClinicCare',
      desc: 'A web-based clinic management system that streamlines patient records, appointments, and inventory management for healthcare providers.',
      tags: ['Database', 'MySQL'],
      link: 'https://github.com/Paul1an/ClinicCare',
      img: 'Gemini_Generated_Image_nfvqdenfvqdenfvq.jpeg',
    },
  ],

  achievements: [
    { icon: '🏆', title: 'Dean’s Lister', meta: '2025', desc: 'Recognized for academic excellence.' },
    { icon: '🥇', title: 'Hackathon Finalist', meta: '2026', desc: 'Top 5 out of 40 teams.' },
    { icon: '📜', title: 'Certification', meta: '2026', desc: 'NASA project develpoment.' },
  ],

  seminars: [
    {
      title: 'NASA Space Apps Challenge',
      meta: 'November 2026 · Online',
      desc: 'A seminar where innovative solutions to space-related challenges are developed.',
      img: 'nasa space.jpg',
    },
    {
      title: 'BYCIT',
      meta: 'April 2025 · CSPC',
      desc: 'A seminar on current trends and developments in computer science and information technology.',
      img: 'bycit.jpg',
    },
  ],

  services: [
    { icon: '🌐', title: 'Web Development', desc: 'Clean, responsive websites for people and small businesses.' },
    { icon: '🐍', title: 'Programming Help', desc: 'Tutoring and code reviews for beginners.' },
    { icon: '🎨', title: 'UI Design', desc: 'Friendly interfaces that are easy to use.' },
  ],

  contactText: 'Have a project, an internship opportunity, or just want to say hi? I’d love to hear from you.',
  contacts: [
    { label: 'Email', value: 'docotpaulian@gmail.com', type: 'email' },
    { label: 'GitHub', value: 'github.com/Paul1an', type: 'link' },
    { label: 'LinkedIn', value: 'linkedin.com/in/Paul Ian Docot', type: 'link' },
    { label: 'Location', value: 'Nabua, Camarines Sur, Philippines', type: 'text' },
  ],
};


/* ==========================================================
   2. HELPERS
   ========================================================== */

let activeFilter = 'All';
const app = document.getElementById('app');

function esc(text) {
  const map = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' };
  return String(text == null ? '' : text).replace(/[&<>"]/g, char => map[char]);
}

function fixUrl(url) {
  return /^(https?:|mailto:)/i.test(url) ? url : 'https://' + url;
}

function imageBox(src, extraClass = '', placeholder = '🖼️') {
  const inner = src
    ? `<img src="${esc(src)}" alt="">`
    : `<span>${placeholder}</span>`;
  return `<div class="imgbox ${extraClass}" ${src ? `data-zoom="${esc(src)}"` : ''}>${inner}</div>`;
}


/* ==========================================================
   3. RENDERING
   ========================================================== */

function renderHero() {
  return `
    <section id="about" class="hero">
      <div class="hero-text rv">
        <div class="eyebrow">Hello, I am</div>
        <h1>${esc(portfolioData.name)}</h1>
        <div class="role">${esc(portfolioData.role)}</div>
        <p class="hero-intro">${esc(portfolioData.intro)}</p>
        <div class="btns">
          <a class="btn" href="#projects">See my work</a>
          <a class="btn alt" href="#contact">Get in touch</a>
        </div>
      </div>
      <div class="hero-portrait rv">
        ${imageBox(portfolioData.avatar, 'avatar', 'Add images/me.png in script.js')}
      </div>
    </section>`;
}

function renderVision() {
  return `
    <section id="vision">
      <div class="eyebrow">Where I’m headed</div>
      <h2>My Vision</h2>
      <div class="card vision rv">
        <q>${esc(portfolioData.vision)}</q>
        <p style="color: var(--muted)">${esc(portfolioData.visionText)}</p>
      </div>
    </section>`;
}

function renderProjectCard(project) {
  const link = project.link
    ? `<div style="margin-top: 10px"><a href="${esc(fixUrl(project.link))}" target="_blank" rel="noopener">View project →</a></div>`
    : '';

  const tags = (project.tags || [])
    .map(tag => `<span class="chip">${esc(tag)}</span>`)
    .join('');

  return `
    <article class="card proj rv">
      ${imageBox(project.img, '', '💻')}
      <div class="pb">
        <h3>${esc(project.title)}</h3>
        <p>${esc(project.desc)}</p>
        ${tags}
        ${link}
      </div>
    </article>`;
}

function renderProjects() {
  const allTags = ['All', ...new Set(portfolioData.projects.flatMap(p => p.tags || []))];
  if (!allTags.includes(activeFilter)) activeFilter = 'All';

  const pills = allTags
    .map(tag => `<button class="pill ${tag === activeFilter ? 'on' : ''}" data-f="${esc(tag)}">${esc(tag)}</button>`)
    .join('');

  const cards = portfolioData.projects
    .filter(p => activeFilter === 'All' || (p.tags || []).includes(activeFilter))
    .map(renderProjectCard)
    .join('');

  return `
    <section id="projects">
      <div class="eyebrow">Things I’ve built</div>
      <h2>Projects</h2>
      <div class="pills">${pills}</div>
      <div class="grid">${cards}</div>
    </section>`;
}

function renderAchievements() {
  const cards = portfolioData.achievements.map(item => `
    <div class="card ach rv">
      <span class="ic">${esc(item.icon)}</span>
      <h3>${esc(item.title)}</h3>
      <div class="meta">${esc(item.meta)}</div>
      <p>${esc(item.desc)}</p>
    </div>`).join('');

  return `
    <section id="achievements">
      <div class="eyebrow">Proud moments</div>
      <h2>Achievements</h2>
      <div class="grid">${cards}</div>
    </section>`;
}

function renderSeminars() {
  const cards = portfolioData.seminars.map(seminar => `
    <div class="card rv">
      ${seminar.img ? imageBox(seminar.img) : ''}
      <div class="pb">
        <div class="meta">${esc(seminar.meta)}</div>
        <h3>${esc(seminar.title)}</h3>
        <p style="margin: 6px 0 0">${esc(seminar.desc)}</p>
      </div>
    </div>`).join('');

  return `
    <section id="seminars">
      <div class="eyebrow">Always learning</div>
      <h2>Seminars Attended</h2>
      <div class="tl">${cards}</div>
    </section>`;
}

function renderServices() {
  const cards = portfolioData.services.map(service => `
    <div class="card svc rv">
      <span class="ic">${esc(service.icon)}</span>
      <h3>${esc(service.title)}</h3>
      <p style="margin-top: 6px">${esc(service.desc)}</p>
    </div>`).join('');

  return `
    <section id="services">
      <div class="eyebrow">How I can help</div>
      <h2>Services</h2>
      <div class="grid">${cards}</div>
    </section>`;
}

function renderContactRow(contact) {
  let value = `<span>${esc(contact.value)}</span>`;

  if (contact.type === 'email') {
    value = `<a href="mailto:${esc(contact.value)}">${esc(contact.value)}</a>`;
  } else if (contact.type === 'link') {
    value = `<a href="${esc(fixUrl(contact.value))}" target="_blank" rel="noopener">${esc(contact.value)}</a>`;
  }

  return `<div class="cr"><b>${esc(contact.label)}</b>${value}</div>`;
}

function renderContact() {
  return `
    <section id="contact">
      <div class="eyebrow">Say hello</div>
      <h2>Contact</h2>
      <div class="card contact rv">
        <div>
          <h3 style="margin-bottom: 10px">Let’s build something together</h3>
          <p style="color: var(--muted)">${esc(portfolioData.contactText)}</p>
        </div>
        <div class="cl">
          ${portfolioData.contacts.map(renderContactRow).join('')}
        </div>
      </div>
    </section>`;
}

function render() {
  app.innerHTML = [
    renderHero(),
    renderVision(),
    renderProjects(),
    renderAchievements(),
    renderSeminars(),
    renderServices(),
    renderContact(),
  ].join('');

  document.querySelectorAll('.rv, h2').forEach(el => {
    const position = Math.min([...el.parentNode.children].indexOf(el), 8);
    el.style.setProperty('--d', position * 75 + 'ms');
    if (revealObserver) revealObserver.observe(el);
    else el.classList.add('in');
  });

  if (sectionObserver) {
    sectionObserver.disconnect();
    document.querySelectorAll('section').forEach(section => sectionObserver.observe(section));
  }
}


/* ==========================================================
   4. INTERACTIONS & FLUID NAVIGATION
   ========================================================== */

const navLinks = document.querySelectorAll('.links a');
const linksContainer = document.getElementById('links');
const navPill = document.createElement('span');
navPill.className = 'nav-pill';
linksContainer.appendChild(navPill);

function moveNavPill(activeLink) {
  if (!activeLink) return;
  navPill.style.width = `${activeLink.offsetWidth}px`;
  navPill.style.transform = `translateX(${activeLink.offsetLeft}px)`;
}

let scrollAnimId = null;

function smoothScrollTo(targetY, durationMs = 1150) {
  if (scrollAnimId) cancelAnimationFrame(scrollAnimId);

  const startY = window.scrollY;
  const distance = targetY - startY;
  let startTime = null;

  const easeInOut = t => t < 0.5
    ? 8 * t * t * t * t
    : 1 - Math.pow(-2 * t + 2, 4) / 2;

  function step(now) {
    if (!startTime) startTime = now;
    const elapsed = now - startTime;
    const progress = Math.min(elapsed / durationMs, 1);

    window.scrollTo(0, startY + distance * easeInOut(progress));

    if (progress < 1) {
      scrollAnimId = requestAnimationFrame(step);
    } else {
      scrollAnimId = null;
    }
  }

  scrollAnimId = requestAnimationFrame(step);
}

['wheel', 'touchstart'].forEach(evt => {
  window.addEventListener(evt, () => {
    if (scrollAnimId) {
      cancelAnimationFrame(scrollAnimId);
      scrollAnimId = null;
    }
  }, { passive: true });
});

function toggleTheme() {
  const root = document.documentElement;
  const isDark = root.dataset.theme
    ? root.dataset.theme === 'dark'
    : matchMedia('(prefers-color-scheme: dark)').matches;

  root.dataset.theme = isDark ? 'light' : 'dark';
  document.getElementById('theme').textContent = isDark ? '🌙' : '☀️';
}

document.addEventListener('click', event => {
  const anchor = event.target.closest('a[href^="#"]');
  if (anchor) {
    const targetId = anchor.getAttribute('href').slice(1);
    const targetEl = document.getElementById(targetId);
    if (targetEl) {
      event.preventDefault();
      history.pushState(null, '', `#${targetId}`);

      const matchingNav = document.querySelector(`.links a[href="#${targetId}"]`);
      if (matchingNav) {
        navLinks.forEach(link => link.classList.toggle('on', link === matchingNav));
        moveNavPill(matchingNav);
      }

      const navHeight = document.querySelector('nav')?.offsetHeight || 70;
      const targetY = targetEl.getBoundingClientRect().top + window.scrollY - navHeight - 12;
      smoothScrollTo(targetY, 1150);
      return;
    }
  }

  const filterBtn = event.target.closest('[data-f]');
  if (filterBtn) {
    activeFilter = filterBtn.dataset.f;
    render();
    return;
  }

  const zoomBox = event.target.closest('[data-zoom]');
  if (zoomBox) {
    const lightbox = document.getElementById('lb');
    lightbox.querySelector('img').src = zoomBox.dataset.zoom;
    lightbox.classList.add('show');
    return;
  }

  if (event.target.closest('#lb')) {
    document.getElementById('lb').classList.remove('show');
    return;
  }

  if (event.target.closest('#theme')) {
    toggleTheme();
  }
});

window.addEventListener('resize', () => {
  moveNavPill(document.querySelector('.links a.on') || navLinks[0]);
});


/* ==========================================================
   5. GPU-COMPOSITED SCROLL GRADIENT & ANIMATIONS
   ========================================================== */

const supportsObserver = 'IntersectionObserver' in window;

const revealObserver = supportsObserver
  ? new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('in');
        revealObserver.unobserve(entry.target);
      });
    }, { threshold: 0.1 })
  : null;

const sectionObserver = supportsObserver
  ? new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        navLinks.forEach(link => {
          const isMatch = link.hash === '#' + entry.target.id;
          link.classList.toggle('on', isMatch);
          if (isMatch) moveNavPill(link);
        });
      });
    }, { rootMargin: '-40% 0px -55% 0px' })
  : null;

const progressBar = document.getElementById('prog');
const blobLayer = document.querySelector('.blobs');
let scrollTicking = false;

function updateScrollGradient() {
  const scrollable = document.documentElement.scrollHeight - innerHeight;
  const p = scrollable > 0 ? Math.min(1, Math.max(0, scrollY / scrollable)) : 0;

  progressBar.style.transform = `scaleX(${p})`;
  blobLayer.style.setProperty('--sp', p.toFixed(4));
}

addEventListener('scroll', () => {
  if (scrollTicking) return;
  scrollTicking = true;
  requestAnimationFrame(() => {
    scrollTicking = false;
    updateScrollGradient();
  });
}, { passive: true });


/* ==========================================================
   6. START-UP
   ========================================================== */

document.getElementById('yr').textContent = new Date().getFullYear();
render();
updateScrollGradient();
requestAnimationFrame(() => moveNavPill(document.querySelector('.links a.on') || navLinks[0]));
