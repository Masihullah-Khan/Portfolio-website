/* Theme, nav and small UX helpers */
(function () {
  const body = document.body;
  const toggle = document.getElementById('darkModeToggle');
  const toggleContainer = document.querySelector('.dark-mode-toggle');

  // determine initial theme (localStorage > prefers-color-scheme)
  const saved = localStorage.getItem('theme');
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  const initialDark = saved ? saved === 'dark' : prefersDark;

  const applyTheme = (dark) => {
    body.classList.toggle('dark-mode', dark);
    if (toggle) toggle.checked = dark;
    if (toggleContainer) toggleContainer.setAttribute('aria-checked', dark ? 'true' : 'false');
    localStorage.setItem('theme', dark ? 'dark' : 'light');
  };

  applyTheme(initialDark);

  if (toggle) {
    // improved handler: add a short 'animating' class to enable nicer easing
    toggle.addEventListener('change', () => {
      const animCls = 'animating';
      if (toggleContainer) toggleContainer.classList.add(animCls);
      // apply theme + persist
      body.classList.toggle('dark-mode', toggle.checked);
      localStorage.setItem('theme', toggle.checked ? 'dark' : 'light');
      if (toggleContainer) toggleContainer.setAttribute('aria-checked', toggle.checked ? 'true' : 'false');

      // remove animating class after transition completes (matches CSS duration ~320ms)
      window.setTimeout(() => {
        if (toggleContainer) toggleContainer.classList.remove(animCls);
      }, 420);
    });
  }

  // If user hasn't set a preference, follow system changes
  if (!saved && window.matchMedia) {
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
      applyTheme(e.matches);
    });
  }

  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');
  const yearEl = document.getElementById('year');
  const links = Array.from(document.querySelectorAll('.nav-links a'));

  // set year
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // toggle handler
  if (toggle) {
    toggle.addEventListener('change', () => {
      body.classList.toggle('dark-mode', toggle.checked);
      localStorage.setItem('theme', toggle.checked ? 'dark' : 'light');
    });
  }

  // accessible hamburger
  if (hamburger && navLinks) {
    hamburger.setAttribute('role', 'button');
    hamburger.setAttribute('tabindex', '0');
    hamburger.addEventListener('click', () => navLinks.classList.toggle('active'));
    hamburger.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        navLinks.classList.toggle('active');
      }
    });
  }

  // smooth scrolling + active link highlight
  links.forEach(a => {
    a.addEventListener('click', (e) => {
      navLinks.classList.remove('active'); // close mobile menu
      const href = a.getAttribute('href');
      if (href && href.startsWith('#')) {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        history.replaceState(null, '', href);
      }
    });
  });

  // highlight current section link on scroll (intersection observer)
  const sections = Array.from(document.querySelectorAll('section[id]'));
  if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        const id = entry.target.id;
        const link = document.querySelector('.nav-links a[href="#' + id + '"]');
        if (link) link.classList.toggle('active', entry.isIntersecting);
      });
    }, { threshold: 0.6 });
    sections.forEach(s => obs.observe(s));
  }

  // basic form validation UX
  const form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', (e) => {
      if (!form.checkValidity()) {
        e.preventDefault();
        form.reportValidity();
      } else {
        // placeholder: implement real submission (email API/fetch)
        e.preventDefault();
        const btn = form.querySelector('button[type="submit"]');
        if (btn) {
          btn.disabled = true;
          btn.textContent = 'Sending...';
        }
        setTimeout(() => {
          alert('Message simulated sent. Replace this with a real API call.');
          form.reset();
          if (btn) { btn.disabled = false; btn.textContent = 'Send Message'; }
        }, 900);
      }
    });
  }

  // lazy-load images (add loading attr in HTML too)
  // fallback: ensure large images have loading="lazy" in markup
})();
