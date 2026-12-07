/* ============================================
   Dialy Fanasina Portfolio - Main JS
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  // ----- Theme Management -----
  const html = document.documentElement;
  const themeToggle = document.getElementById('theme-toggle');
  const themeIcon = document.getElementById('theme-icon');
  const themeModal = document.getElementById('theme-modal');
  const themeOptions = document.querySelectorAll('.theme-option');

  // Check saved preference
  const savedTheme = localStorage.getItem('portfolio-theme');

  function applyTheme(theme) {
    html.setAttribute('data-theme', theme);
    localStorage.setItem('portfolio-theme', theme);
    updateThemeIcon(theme);
  }

  function updateThemeIcon(theme) {
    if (theme === 'light') {
      themeIcon.classList.remove('fa-moon');
      themeIcon.classList.add('fa-sun');
    } else {
      themeIcon.classList.remove('fa-sun');
      themeIcon.classList.add('fa-moon');
    }
  }

  // First visit: show theme chooser
  if (!savedTheme) {
    themeModal.classList.remove('hidden');
  } else {
    applyTheme(savedTheme);
  }

  // Theme option buttons in modal
  themeOptions.forEach(btn => {
    btn.addEventListener('click', () => {
      const theme = btn.dataset.theme;
      applyTheme(theme);
      themeModal.classList.add('hidden');
    });
  });

  // Toggle button in header
  themeToggle.addEventListener('click', () => {
    const current = html.getAttribute('data-theme') || 'dark';
    const next = current === 'dark' ? 'light' : 'dark';
    applyTheme(next);
  });

  // ----- Mobile Navigation -----
  const navToggle = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('show');
    const icon = navToggle.querySelector('i');
    icon.classList.toggle('fa-bars');
    icon.classList.toggle('fa-times');
  });

  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('show');
      const icon = navToggle.querySelector('i');
      icon.classList.add('fa-bars');
      icon.classList.remove('fa-times');
    });
  });

  // ----- Header scroll effect -----
  const header = document.getElementById('header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // ----- Active nav link on scroll -----
  const sections = document.querySelectorAll('section[id]');

  function highlightNav() {
    const scrollY = window.scrollY + 100;

    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');
      const link = document.querySelector(`.nav-link[href="#${id}"]`);

      if (link) {
        if (scrollY >= top && scrollY < top + height) {
          navLinks.forEach(l => l.classList.remove('active'));
          link.classList.add('active');
        }
      }
    });
  }

  window.addEventListener('scroll', highlightNav);

  // ----- Back to top -----
  const backToTop = document.getElementById('back-to-top');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      backToTop.classList.add('visible');
    } else {
      backToTop.classList.remove('visible');
    }
  });

  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // ----- Scroll animations -----
  const fadeElements = document.querySelectorAll(
    '.stat-card, .skill-category, .timeline-item, .contact-card, .languages'
  );

  fadeElements.forEach(el => el.classList.add('fade-up'));

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
  );

  fadeElements.forEach(el => observer.observe(el));

  // ----- Contact form (Formspree) -----
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      const form = e.target;
      const status = document.getElementById('form-status');
      const btn = document.getElementById('submit-btn');
      const btnText = document.getElementById('btn-text');
      const action = form.getAttribute('action');

      // Vérifie si l'ID Formspree a été configuré
      if (!action || action.includes('YOUR_FORM_ID')) {
        status.innerHTML = '<span class="status-error"><i class="fas fa-exclamation-circle"></i> Formspree n\'est pas encore configuré. Utilise le lien email ci-dessous.</span>';
        status.className = 'form-status show error';
        return;
      }

      // État de chargement
      btn.disabled = true;
      btnText.textContent = 'Envoi en cours...';
      status.className = 'form-status';
      status.innerHTML = '';

      try {
        const response = await fetch(action, {
          method: 'POST',
          body: new FormData(form),
          headers: { Accept: 'application/json' }
        });

        if (response.ok) {
          status.innerHTML = '<span class="status-success"><i class="fas fa-check-circle"></i> Message envoyé avec succès ! Je te répondrai bientôt.</span>';
          status.className = 'form-status show success';
          form.reset();
        } else {
          const data = await response.json().catch(() => ({}));
          const msg = data.errors
            ? data.errors.map(err => err.message).join(', ')
            : 'Une erreur est survenue. Réessaie ou envoie un email directement.';
          status.innerHTML = `<span class="status-error"><i class="fas fa-exclamation-circle"></i> ${msg}</span>`;
          status.className = 'form-status show error';
        }
      } catch (err) {
        status.innerHTML = '<span class="status-error"><i class="fas fa-exclamation-circle"></i> Erreur réseau. Vérifie ta connexion ou envoie un email directement.</span>';
        status.className = 'form-status show error';
      } finally {
        btn.disabled = false;
        btnText.textContent = 'Envoyer le message';
      }
    });
  }
});
