/* ============================================
   GREEN MITRA — JavaScript
   ============================================ */

(function () {
  'use strict';

  // ── Navbar scroll effect ──────────────────────────────────────────
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 20);
  });

  // ── Mobile hamburger ──────────────────────────────────────────────
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('navLinks');
  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      navLinks.classList.toggle('open');
    });
    // Close on link click
    navLinks.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => navLinks.classList.remove('open'));
    });
  }

  // ── Generate floating particles ───────────────────────────────────
  const particleContainer = document.getElementById('particles');
  if (particleContainer) {
    for (let i = 0; i < 22; i++) {
      const p = document.createElement('div');
      p.className = 'particle';
      p.style.cssText = `
        left: ${Math.random() * 100}%;
        top:  ${Math.random() * 100}%;
        animation-delay: ${Math.random() * 6}s;
        animation-duration: ${7 + Math.random() * 5}s;
        width:  ${4 + Math.random() * 6}px;
        height: ${4 + Math.random() * 6}px;
        opacity: ${0.2 + Math.random() * 0.5};
      `;
      particleContainer.appendChild(p);
    }
  }

  // ── Intersection Observer for AOS animations ──────────────────────
  const aosElements = document.querySelectorAll('[data-aos]');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const delay = entry.target.dataset.delay || 0;
        setTimeout(() => {
          entry.target.classList.add('aos-animate');
        }, parseInt(delay));
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  aosElements.forEach(el => observer.observe(el));

  // ── Animated stat counters ────────────────────────────────────────
  function animateCounter(el, target, duration = 1800) {
    const start   = performance.now();
    const display = el;
    const isLarge = target > 999;

    const tick = (now) => {
      const elapsed  = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // Ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.floor(eased * target);

      if (isLarge) {
        // Format as "10,000"
        display.textContent = current.toLocaleString('en-IN');
      } else {
        display.textContent = current;
      }

      if (progress < 1) requestAnimationFrame(tick);
      else display.textContent = isLarge ? target.toLocaleString('en-IN') : target;
    };

    requestAnimationFrame(tick);
  }

  // Trigger counters when stats section enters view
  const statsSection = document.querySelector('.stats');
  if (statsSection) {
    let triggered = false;
    const statsObserver = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && !triggered) {
        triggered = true;
        document.querySelectorAll('.stat-number[data-target]').forEach(el => {
          const target = parseInt(el.dataset.target);
          animateCounter(el, target);
        });
        statsObserver.unobserve(statsSection);
      }
    }, { threshold: 0.3 });
    statsObserver.observe(statsSection);
  }

  // ── Smooth scroll for anchor links ───────────────────────────────
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = 80;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  // ── Market card price pulse animation ────────────────────────────
  function pulsePrices() {
    const prices = document.querySelectorAll('.price');
    prices.forEach(p => {
      p.style.transition = 'opacity 0.3s';
      p.style.opacity = '0.5';
      setTimeout(() => { p.style.opacity = '1'; }, 300);
    });
  }

  // Pulse every 4 seconds for live feel
  setInterval(pulsePrices, 4000);

  // ── Button click ripple effect ────────────────────────────────────
  document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', function (e) {
      const ripple = document.createElement('span');
      const rect   = this.getBoundingClientRect();
      const size   = Math.max(rect.width, rect.height);
      ripple.style.cssText = `
        position:absolute;
        border-radius:50%;
        background:rgba(255,255,255,0.3);
        width:${size}px;height:${size}px;
        left:${e.clientX - rect.left - size/2}px;
        top:${e.clientY - rect.top - size/2}px;
        transform:scale(0);
        animation:ripple-anim 0.6s ease-out forwards;
        pointer-events:none;
      `;
      this.style.position = 'relative';
      this.style.overflow = 'hidden';
      this.appendChild(ripple);
      setTimeout(() => ripple.remove(), 700);
    });
  });

  // Inject ripple keyframes
  const style = document.createElement('style');
  style.textContent = `
    @keyframes ripple-anim {
      to { transform: scale(2.5); opacity: 0; }
    }
  `;
  document.head.appendChild(style);

  // ── Live BADGE blink ──────────────────────────────────────────────
  const style2 = document.createElement('style');
  style2.textContent = `
    .market-badge {
      animation: badge-blink 2s infinite;
    }
    @keyframes badge-blink {
      0%, 100% { opacity: 1; }
      50%       { opacity: 0.6; }
    }
  `;
  document.head.appendChild(style2);

  console.log('🌿 Green Mitra — Initialized');
})();
