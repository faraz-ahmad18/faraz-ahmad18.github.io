/* =========================================
   FARAZ AHMAD PORTFOLIO — ANIMATIONS.JS
   GSAP · AOS · Typed.js · Canvas Particles
   ========================================= */

'use strict';

/* ---- Custom Cursor & Magnetic Elements ---- */
(function initCursorAndMagnetic() {
  if (typeof gsap === 'undefined' || window.matchMedia('(pointer: coarse)').matches) return;

  // Create cursor elements dynamically if they don't match new structure
  let dot = document.querySelector('.cursor-dot');
  if (!document.querySelector('.cursor-wrapper')) {
    const wrapper = document.createElement('div');
    wrapper.className = 'cursor-wrapper';
    if (dot) dot.remove(); // remove old dot
    document.querySelectorAll('.cursor-outline').forEach(e => e.remove()); // remove old outline
    dot = document.createElement('div');
    dot.className = 'cursor-dot';
    wrapper.appendChild(dot);
    document.body.appendChild(wrapper);
  }

  // GSAP tracking for smooth cursor
  let mouse = { x: 0, y: 0 };
  let pos = { x: 0, y: 0 };

  const xSet = gsap.quickSetter(dot, "x", "px");
  const ySet = gsap.quickSetter(dot, "y", "px");

  window.addEventListener("mousemove", e => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });

  gsap.ticker.add(() => {
    // ease interpolation for smooth follow
    const dt = 1.0 - Math.pow(1.0 - 0.15, gsap.ticker.deltaRatio());
    pos.x += (mouse.x - pos.x) * dt;
    pos.y += (mouse.y - pos.y) * dt;
    xSet(pos.x);
    ySet(pos.y);
  });

  // State triggers
  const hoverTags = 'a, button, .nav-cta, .social-btn, input, textarea, .filter-btn';
  document.querySelectorAll(hoverTags).forEach(el => {
    el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
    el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
  });

  // Project card "View" state
  document.querySelectorAll('.project-card').forEach(el => {
    el.addEventListener('mouseenter', () => {
      document.body.classList.add('cursor-view');
      dot.innerText = 'VIEW';
    });
    el.addEventListener('mouseleave', () => {
      document.body.classList.remove('cursor-view');
      dot.innerText = '';
    });
  });

  // Magnetic Effect
  const magneticElements = document.querySelectorAll('.nav-link, .nav-cta, .social-btn, .btn-primary, .filter-btn');
  magneticElements.forEach(elem => {
    elem.addEventListener('mousemove', function (e) {
      const rect = this.getBoundingClientRect();
      const h = rect.width / 2;
      const w = rect.height / 2;
      const x = e.clientX - rect.left - h;
      const y = e.clientY - rect.top - w;

      gsap.to(this, {
        x: x * 0.4,
        y: y * 0.4,
        duration: 0.4,
        ease: 'power3.out'
      });
    });
    elem.addEventListener('mouseleave', function () {
      gsap.to(this, {
        x: 0,
        y: 0,
        duration: 0.7,
        ease: 'elastic.out(1, 0.3)'
      });
    });
  });

})();

/* ---- Loader ---- */
window.addEventListener('load', () => {
  setTimeout(() => {
    const loader = document.getElementById('loader');
    if (loader) loader.classList.add('hidden');
  }, 1200);
});

/* ---- Navbar scroll effect ---- */
(function initNavbar() {
  const navbar = document.getElementById('navbar');
  const toggle = document.getElementById('navToggle');
  const mobileMenu = document.getElementById('mobileMenu');
  if (!navbar) return;

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  });

  if (toggle && mobileMenu) {
    toggle.addEventListener('click', () => {
      mobileMenu.classList.toggle('open');
    });
    // close on link click
    mobileMenu.querySelectorAll('.mobile-link').forEach(link => {
      link.addEventListener('click', () => mobileMenu.classList.remove('open'));
    });
  }

  // Active nav link on scroll
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');
  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(s => {
      if (window.scrollY >= s.offsetTop - 200) current = s.id;
    });
    navLinks.forEach(l => {
      l.classList.toggle('active', l.getAttribute('href') === '#' + current);
    });
  });
})();

/* ---- Hero Canvas Particles (Upgraded to Fluid Blobs) ---- */
(function initHeroCanvas() {
  const canvas = document.getElementById('heroCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  const COLORS = ['rgba(124, 58, 237, 0.6)', 'rgba(6, 182, 212, 0.6)', 'rgba(244, 114, 182, 0.5)', 'rgba(76, 29, 149, 0.7)'];
  const NUM_BLOBS = 6;

  const blobs = Array.from({ length: NUM_BLOBS }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    vx: (Math.random() - 0.5) * 1.5,
    vy: (Math.random() - 0.5) * 1.5,
    r: Math.random() * 300 + 200,
    color: COLORS[Math.floor(Math.random() * COLORS.length)],
  }));

  let mouse = { x: canvas.width / 2, y: canvas.height / 2 };
  canvas.addEventListener('mousemove', e => { mouse.x = e.clientX; mouse.y = e.clientY; });

  function drawBlobs() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Smooth composite blending for mesh gradient feel
    ctx.globalCompositeOperation = 'screen';

    // Interactive mouse blob
    const mouseGrd = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, 400);
    mouseGrd.addColorStop(0, 'rgba(139, 92, 246, 0.15)');
    mouseGrd.addColorStop(1, 'transparent');
    ctx.beginPath();
    ctx.arc(mouse.x, mouse.y, 400, 0, Math.PI * 2);
    ctx.fillStyle = mouseGrd;
    ctx.fill();

    blobs.forEach(b => {
      b.x += b.vx;
      b.y += b.vy;

      // Bounce off walls smoothly
      if (b.x - b.r < 0 || b.x + b.r > canvas.width) b.vx *= -1;
      if (b.y - b.r < 0 || b.y + b.r > canvas.height) b.vy *= -1;

      const grd = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.r);
      grd.addColorStop(0, b.color);
      grd.addColorStop(1, 'transparent');

      ctx.beginPath();
      ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
      ctx.fillStyle = grd;
      ctx.fill();
    });

    ctx.globalCompositeOperation = 'source-over';
    requestAnimationFrame(drawBlobs);
  }
  drawBlobs();
})();

/* ---- AOS ---- */
AOS.init({
  duration: 700,
  easing: 'ease-out-cubic',
  once: true,
  offset: 80,
});

/* ---- Typed.js ---- */
(function initTyped() {
  const el = document.getElementById('typed-text');
  if (!el || typeof Typed === 'undefined') return;
  new Typed('#typed-text', {
    strings: [
      'Senior Software Engineer',
      'Backend Architect',
      'Cloud Native Developer',
      'Microservices Specialist',
      'Competitive Programmer',
      'ML Enthusiast',
    ],
    typeSpeed: 55,
    backSpeed: 30,
    backDelay: 2000,
    loop: true,
    showCursor: false,
  });
})();

/* ---- GSAP Hero Entrance ---- */
(function initHeroGSAP() {
  if (typeof gsap === 'undefined') return;

  gsap.registerPlugin(ScrollTrigger);

  const tl = gsap.timeline({ delay: 1.25 }); // after loader (1.2s) + tiny buffer
  tl
    .to('.hero-badge', { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }, 0)
    .to('#nameLine1', { opacity: 1, y: 0, duration: 0.8, ease: 'power4.out' }, 0.15)
    .to('#nameLine2', { opacity: 1, y: 0, duration: 0.8, ease: 'power4.out' }, 0.3)
    .to('.hero-role', { opacity: 1, duration: 0.6, ease: 'power2.out' }, 0.5)
    .to('.hero-desc', { opacity: 1, y: 0, duration: 0.7, ease: 'power2.out' }, 0.65)
    .to('.hero-stats', { opacity: 1, y: 0, duration: 0.7, ease: 'power2.out' }, 0.8)
    .to('.hero-actions', { opacity: 1, y: 0, duration: 0.7, ease: 'power2.out' }, 0.95);

  // Parallax hero
  gsap.to('.hero-content', {
    scrollTrigger: {
      trigger: '#hero',
      start: 'top top',
      end: 'bottom top',
      scrub: 1,
    },
    y: 120,
    opacity: 0.3,
    ease: 'none',
  });
})();

/* ---- Counter Animation ---- */
(function initCounters() {
  const counters = document.querySelectorAll('.stat-num');
  if (!counters.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = +el.dataset.target;
      const duration = 1800;
      const start = performance.now();
      (function step(now) {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.floor(eased * target);
        if (progress < 1) requestAnimationFrame(step);
        else el.textContent = target;
      })(start);
      observer.unobserve(el);
    });
  }, { threshold: 0.5 });

  counters.forEach(c => observer.observe(c));
})();

/* ---- Smooth scroll for anchor links ---- */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

/* ---- GSAP ScrollTrigger Advanced Staggers ---- */
(function initScrollAnimations() {
  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;

  // Stagger Timeline Cards
  ScrollTrigger.batch('.timeline-card', {
    onEnter: batch => gsap.fromTo(batch,
      { opacity: 0, y: 60, scale: 0.95 },
      { opacity: 1, y: 0, scale: 1, duration: 0.8, stagger: 0.15, ease: 'power3.out', overwrite: true }
    ),
    start: 'top 85%',
  });

  // Stagger Project Cards
  ScrollTrigger.batch('.project-card', {
    onEnter: batch => gsap.fromTo(batch,
      { opacity: 0, y: 60, scale: 0.95, rotationX: 10 },
      { opacity: 1, y: 0, scale: 1, rotationX: 0, duration: 0.8, stagger: 0.15, ease: 'power3.out', overwrite: true }
    ),
    start: 'top 85%',
  });

  // Section Headers Reveal
  gsap.utils.toArray('.section-header').forEach(header => {
    gsap.from(header, {
      scrollTrigger: {
        trigger: header,
        start: 'top 90%',
      },
      y: 40,
      opacity: 0,
      duration: 1,
      ease: 'back.out(1.4)'
    });
  });

})();

/* ---- Dark / Light Mode Toggle ---- */
(function initThemeToggle() {
  const btn = document.getElementById('themeToggle');
  const icon = document.getElementById('themeIcon');
  if (!btn) return;

  function applyTheme(isLight) {
    document.body.classList.toggle('light-mode', isLight);
    icon.className = isLight ? 'fa fa-moon' : 'fa fa-sun';
    localStorage.setItem('theme', isLight ? 'light' : 'dark');
  }

  // Restore saved preference
  const saved = localStorage.getItem('theme');
  if (saved === 'light') applyTheme(true);

  btn.addEventListener('click', () => {
    applyTheme(!document.body.classList.contains('light-mode'));
  });
})();

/* ---- Back to Top ---- */
(function initBackToTop() {
  const btn = document.getElementById('backToTop');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 400);
  });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
})();

/* ---- Project Filter Tabs ---- */
(function initProjectFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.project-card');
  if (!filterBtns.length) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;
      cards.forEach(card => {
        const match = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('hidden', !match);
      });
    });
  });
})();

/* ---- Active Nav — include footer#contact and section#education ---- */
(function patchActiveNav() {
  // Extend the existing active-nav logic to also pick up footer and education
  const extraEls = document.querySelectorAll('footer[id], section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    let current = '';
    extraEls.forEach(el => {
      if (window.scrollY >= el.offsetTop - 200) current = el.id;
    });
    navLinks.forEach(l => {
      l.classList.toggle('active', l.getAttribute('href') === '#' + current);
    });
  }, { passive: true });
})();

/* ---- Scroll Progress Bar ---- */
(function initScrollProgress() {
  const bar = document.getElementById('scrollProgress');
  if (!bar) return;
  window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    const total = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = (scrolled / total * 100) + '%';
  }, { passive: true });
})();

/* ---- Sliding Nav Indicator ---- */
(function initNavIndicator() {
  const indicator = document.getElementById('navIndicator');
  const navLinks  = document.querySelectorAll('.nav-link');
  const navLinksWrap = document.getElementById('navLinks');
  if (!indicator || !navLinksWrap) return;

  function moveIndicator(el) {
    const wrapRect = navLinksWrap.getBoundingClientRect();
    const rect = el.getBoundingClientRect();
    indicator.style.left    = (rect.left - wrapRect.left) + 'px';
    indicator.style.width   = rect.width + 'px';
    indicator.style.opacity = '1';
  }

  navLinks.forEach(link => {
    link.addEventListener('mouseenter', () => moveIndicator(link));
    link.addEventListener('focus',      () => moveIndicator(link));
  });
  navLinksWrap.addEventListener('mouseleave', () => {
    // Slide back to active link
    const active = navLinksWrap.querySelector('.nav-link.active');
    if (active) moveIndicator(active); else indicator.style.opacity = '0';
  });

  // Keep indicator on active link on scroll
  const scrollHandler = () => {
    const active = navLinksWrap.querySelector('.nav-link.active');
    if (active) moveIndicator(active); else indicator.style.opacity = '0';
  };
  window.addEventListener('scroll', scrollHandler, { passive: true });
  // Initial position
  setTimeout(scrollHandler, 200);
})();

/* ---- Button Ripple Effect ---- */
(function initRipple() {
  document.querySelectorAll('.btn-primary').forEach(btn => {
    btn.addEventListener('click', function (e) {
      const rect = this.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const ripple = document.createElement('span');
      ripple.className = 'ripple';
      ripple.style.cssText = `
        width: ${size}px; height: ${size}px;
        left: ${e.clientX - rect.left - size / 2}px;
        top:  ${e.clientY - rect.top  - size / 2}px;
      `;
      this.appendChild(ripple);
      ripple.addEventListener('animationend', () => ripple.remove());
    });
  });
})();

/* ---- Advanced Hover Interactions (Tilt & Glow) ---- */
(function initAdvancedInteractions() {
  const cards = document.querySelectorAll('.project-card, .timeline-card, .about-info-card');

  if (typeof VanillaTilt !== 'undefined') {
    VanillaTilt.init(Array.from(cards), {
      max: 5,
      speed: 400,
      glare: true,
      "max-glare": 0.1,
      scale: 1.02
    });
  }

  // Mouse Glow Effect
  cards.forEach(card => {
    card.classList.add('card-glow-wrapper');
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty('--x', `${x}px`);
      card.style.setProperty('--y', `${y}px`);
    });
  });
})();
