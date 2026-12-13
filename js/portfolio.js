
(() => {
  const menu = document.getElementById('mobile-menu');
  const nav = document.getElementById('portfolio-nav');

  // Mobile navigation
  if (menu && nav) {
    menu.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      menu.setAttribute('aria-expanded', String(open));
    });

    nav.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        nav.classList.remove('open');
        menu.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Automatically update copyright year
  document.querySelectorAll('[data-year]').forEach(el => {
    el.textContent = new Date().getFullYear();
  });

  // Reveal sections as the visitor scrolls
  const revealItems = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -35px 0px'
      }
    );

    revealItems.forEach(el => observer.observe(el));
  } else {
    revealItems.forEach(el => el.classList.add('is-visible'));
  }

  // Background particle animation
  const canvas = document.getElementById('particle-canvas');

  if (
    canvas &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ) {
    const ctx = canvas.getContext('2d');

    let w = 0;
    let h = 0;
    let particles = [];
    let raf;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

      w = canvas.clientWidth;
      h = canvas.clientHeight;

      canvas.width = w * dpr;
      canvas.height = h * dpr;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      particles = Array.from(
        {
          length: Math.min(48, Math.floor(w * h / 26000))
        },
        () => ({
          x: Math.random() * w,
          y: Math.random() * h,
          r: Math.random() * 1.5 + 0.4,
          vx: (Math.random() - 0.5) * 0.22,
          vy: (Math.random() - 0.5) * 0.22,
          a: Math.random() * 0.35 + 0.12
        })
      );
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);

      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(64,137,219,${p.a})`;
        ctx.fill();
      }

      raf = requestAnimationFrame(draw);
    };

    resize();
    draw();

    window.addEventListener(
      'resize',
      () => {
        cancelAnimationFrame(raf);
        resize();
        draw();
      },
      { passive: true }
    );
  }

  // Subtle pointer-responsive light on devices with a hover pointer
  if (window.matchMedia('(hover:hover)').matches) {
    document.addEventListener(
      'pointermove',
      e => {
        document.documentElement.style.setProperty(
          '--pointer-x',
          `${e.clientX}px`
        );

        document.documentElement.style.setProperty(
          '--pointer-y',
          `${e.clientY}px`
        );
      },
      { passive: true }
    );
  }
})();
