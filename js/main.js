// Small enhancements: mobile menu, active nav link, artifact filters, image lightbox, reveal-on-scroll.
(() => {
  const header = document.querySelector('.site-header');
  const nav = document.getElementById('nav');
  const menuBtn = document.querySelector('.menu-btn');

  // Mobile menu
  menuBtn.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', String(open));
  });
  nav.addEventListener('click', (e) => {
    if (e.target.tagName === 'A') {
      nav.classList.remove('open');
      menuBtn.setAttribute('aria-expanded', 'false');
    }
  });

  // Header border on scroll
  const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 8);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Highlight the nav link for the section in view
  const links = [...nav.querySelectorAll('a')];
  const sections = links.map((a) => document.querySelector(a.getAttribute('href')));
  const spy = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((a) => {
          const active = a.getAttribute('href') === `#${entry.target.id}`;
          a.classList.toggle('active', active);
          if (active) a.setAttribute('aria-current', 'true');
          else a.removeAttribute('aria-current');
        });
      });
    },
    { rootMargin: '-45% 0px -50% 0px' },
  );
  sections.forEach((s) => s && spy.observe(s));

  // Artifact filters (with counts)
  const filterButtons = document.querySelectorAll('.filters button');
  const artifacts = document.querySelectorAll('.artifact');
  filterButtons.forEach((btn) => {
    const type = btn.dataset.filter;
    const count = type === 'all' ? artifacts.length : document.querySelectorAll(`.artifact[data-type="${type}"]`).length;
    btn.insertAdjacentHTML('beforeend', `<span class="count">${count}</span>`);
    btn.addEventListener('click', () => {
      filterButtons.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      artifacts.forEach((a) => {
        a.hidden = type !== 'all' && a.dataset.type !== type;
      });
    });
  });

  // Lightbox for images
  const dialog = document.querySelector('dialog.lightbox');
  const big = dialog.querySelector('img');
  const caption = dialog.querySelector('p');
  document.querySelectorAll('[data-zoom]').forEach((btn) => {
    btn.setAttribute('aria-label', `Enlarge: ${btn.querySelector('img').alt}`);
    btn.addEventListener('click', () => {
      const img = btn.querySelector('img');
      big.src = img.src;
      big.alt = img.alt;
      caption.textContent = btn.closest('.artifact').querySelector('h3').textContent;
      dialog.showModal();
    });
  });
  dialog.querySelector('.close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) dialog.close();
  });

  // Pause other videos when one starts
  const videos = document.querySelectorAll('video');
  videos.forEach((v) => v.addEventListener('play', () => videos.forEach((o) => o !== v && o.pause())));

  // Gentle reveal on scroll
  const reveal = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          reveal.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 },
  );
  document.querySelectorAll('.reveal').forEach((el) => reveal.observe(el));

  document.getElementById('year').textContent = new Date().getFullYear();
})();
