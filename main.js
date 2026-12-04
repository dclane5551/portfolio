{
  // Mobile menu
  const btn = document.querySelector('.menu-btn');
  const nav = document.getElementById('site-nav');
  if (btn && nav) {
    btn.addEventListener('click', () => {
      const open = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!open));
      nav.classList.toggle('open', !open);
    });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && nav.classList.contains('open')) {
        nav.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); btn.focus();
      }
    });
  }

  // Case study section highlight
  const tocLinks = document.querySelectorAll('.toc a');
  if (tocLinks.length && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (en.isIntersecting) tocLinks.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + en.target.id));
      });
    }, { rootMargin: '-30% 0px -60% 0px' });
    document.querySelectorAll('.cs-sec').forEach(s => io.observe(s));
  }

  // Contact form: GitHub Pages has no server, so open the visitor's email app with the message filled in
  const form = document.querySelector('.form');
  if (form) form.addEventListener('submit', e => {
    e.preventDefault();
    const status = form.querySelector('.form-status');
    if (!form.checkValidity()) { status.textContent = 'Please fill in every field with a valid email address.'; return; }
    const name = form.name.value.trim(), email = form.email.value.trim(), msg = form.msg.value.trim();
    const subject = encodeURIComponent(`Portfolio message from ${name}`);
    const body = encodeURIComponent(`${msg}\n\n${name}\n${email}`);
    status.textContent = 'Opening your email app...';
    window.location.href = `mailto:${form.dataset.email}?subject=${subject}&body=${body}`;
  });
}
