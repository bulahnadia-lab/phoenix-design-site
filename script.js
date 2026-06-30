document.addEventListener('DOMContentLoaded', () => {

  /* ===== BURGER MENU ===== */
  const burger = document.getElementById('burger');
  const body = document.body;
  if (burger) {
    burger.addEventListener('click', () => {
      const isOpen = body.classList.toggle('nav-open');
      burger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
    document.querySelectorAll('.nav-mobile a').forEach(link => {
      link.addEventListener('click', () => {
        body.classList.remove('nav-open');
        burger.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ===== MOBILE SERVICES SUBMENU ===== */
  const mobileServicesTrigger = document.getElementById('mobileServicesTrigger');
  const mobileServicesSubmenu = document.getElementById('mobileServicesSubmenu');
  if (mobileServicesTrigger && mobileServicesSubmenu) {
    mobileServicesTrigger.addEventListener('click', () => {
      mobileServicesTrigger.classList.toggle('is-open');
      mobileServicesSubmenu.classList.toggle('is-open');
    });
  }

  /* ===== BEFORE / AFTER SLIDER ===== */
  const baSlider = document.getElementById('baSlider');
  const baBeforeWrap = document.getElementById('baBeforeWrap');
  const baHandle = document.getElementById('baHandle');
  const baRange = document.getElementById('baRange');

  function setBaPosition(percent) {
    const clamped = Math.max(0, Math.min(100, percent));
    baBeforeWrap.style.width = clamped + '%';
    baHandle.style.left = clamped + '%';
    baRange.value = clamped;
  }

  if (baSlider && baRange) {
    baRange.addEventListener('input', (e) => setBaPosition(Number(e.target.value)));

    let dragging = false;
    const getPercentFromEvent = (clientX) => {
      const rect = baSlider.getBoundingClientRect();
      return ((clientX - rect.left) / rect.width) * 100;
    };

    baSlider.addEventListener('mousedown', (e) => {
      dragging = true;
      setBaPosition(getPercentFromEvent(e.clientX));
    });
    window.addEventListener('mousemove', (e) => {
      if (!dragging) return;
      setBaPosition(getPercentFromEvent(e.clientX));
    });
    window.addEventListener('mouseup', () => { dragging = false; });

    baSlider.addEventListener('touchstart', (e) => {
      dragging = true;
      setBaPosition(getPercentFromEvent(e.touches[0].clientX));
    }, { passive: true });
    baSlider.addEventListener('touchmove', (e) => {
      if (!dragging) return;
      setBaPosition(getPercentFromEvent(e.touches[0].clientX));
    }, { passive: true });
    window.addEventListener('touchend', () => { dragging = false; });

    setBaPosition(50);
  }

  /* ===== PORTFOLIO FILTERS ===== */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const pfItems = document.querySelectorAll('.pf-item[data-cat]');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      const filter = btn.dataset.filter;
      pfItems.forEach(item => {
        const show = filter === 'all' || item.dataset.cat === filter;
        item.style.display = show ? '' : 'none';
      });
    });
  });

  /* ===== SCROLL REVEAL ===== */
  const revealEls = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(el => observer.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('is-visible'));
  }

  /* ===== SCROLL TOP BUTTON ===== */
  const scrollTopBtn = document.getElementById('scrollTop');
  if (scrollTopBtn) {
    window.addEventListener('scroll', () => {
      scrollTopBtn.classList.toggle('is-visible', window.scrollY > 600);
    });
    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ===== CONTACT FORM ===== */
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = contactForm.querySelector('button[type="submit"]');
      const originalText = btn.textContent;
      btn.textContent = 'Дякуємо! Зв\'яжемось скоро';
      btn.disabled = true;
      contactForm.reset();
      setTimeout(() => {
        btn.textContent = originalText;
        btn.disabled = false;
      }, 3000);
    });
  }

});
