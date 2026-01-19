(() => {
  const navToggle = document.querySelector('[data-nav-toggle]');
  const nav = document.querySelector('[data-nav]');

  function setNav(open) {
    if (!navToggle || !nav) return;
    nav.classList.toggle('open', open);
    navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  }

  if (navToggle && nav) {
    navToggle.addEventListener('click', () => {
      const open = nav.classList.contains('open');
      setNav(!open);
    });

    document.addEventListener('click', (e) => {
      const target = e.target;
      if (!(target instanceof Element)) return;
      if (nav.contains(target) || navToggle.contains(target)) return;
      setNav(false);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') setNav(false);
    });
  }

  // Set active nav link
  const path = (window.location.pathname.split('/').pop() || 'index.html').toLowerCase();
  document.querySelectorAll('a[data-nav-link]').forEach((a) => {
    const href = (a.getAttribute('href') || '').toLowerCase();
    if (!href) return;
    if (href === path) a.setAttribute('aria-current', 'page');
  });

  // Contact form UX (front-end only)
  const form = document.querySelector('[data-contact-form]');
  const toast = document.querySelector('[data-toast]');

  function showToast(type, message) {
    if (!toast) return;
    toast.classList.remove('ok', 'err', 'show');
    toast.classList.add(type === 'ok' ? 'ok' : 'err');
    toast.textContent = message;
    toast.classList.add('show');
  }

  if (form instanceof HTMLFormElement) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(form);
      const name = String(fd.get('name') || '').trim();
      const email = String(fd.get('email') || '').trim();
      const message = String(fd.get('message') || '').trim();

      const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      if (!name || !email || !message) {
        showToast('err', 'Please fill in your name, email, and message.');
        return;
      }
      if (!emailOk) {
        showToast('err', 'Please enter a valid email address.');
        return;
      }

      // Demo behavior: success toast + copy message to clipboard if available.
      showToast('ok', 'Thanks! Your message is ready. (Demo) You can wire this to EmailJS / a backend later.');
      if (navigator.clipboard?.writeText) {
        const payload =
          `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}\n`;
        navigator.clipboard.writeText(payload).catch(() => {});
      }
      form.reset();
    });
  }

  // Footer year
  const year = document.querySelector('[data-year]');
  if (year) year.textContent = String(new Date().getFullYear());
})();

