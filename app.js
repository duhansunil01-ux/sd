/* shared: theme, cursor, reveals, page transitions, tweaks */

(function () {
  // ─── theme ────────────────────────────────────────────────
  const STORE_KEY = 'apk-prefs-v1';
  const prefs = (() => {
    try { return JSON.parse(localStorage.getItem(STORE_KEY)) || {}; }
    catch { return {}; }
  })();

  function applyTheme(t) {
    document.documentElement.setAttribute('data-theme', t);
    document.querySelectorAll('[data-theme-icon]').forEach(el => {
      el.textContent = t === 'dark' ? '☼' : '☾';
    });
    document.querySelectorAll('[data-theme-label]').forEach(el => {
      el.textContent = t === 'dark' ? 'light' : 'dark';
    });
    document.querySelectorAll('.seg.theme-seg button').forEach(b => {
      b.classList.toggle('on', b.dataset.theme === t);
    });
  }
  function setTheme(t) {
    prefs.theme = t;
    localStorage.setItem(STORE_KEY, JSON.stringify(prefs));
    applyTheme(t);
  }
  const initialTheme = prefs.theme || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  applyTheme(initialTheme);

  // ─── cursor ────────────────────────────────────────────────
  function setupCursor() {
    if (matchMedia('(hover: none), (pointer: coarse)').matches) return;
    const dot = document.createElement('div');
    dot.className = 'cursor';
    dot.innerHTML = '<svg viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path d="M2 1.5 L2 17.5 L6.2 13.6 L9 19 L11.8 17.6 L9 12.2 L14.5 12.2 Z"/></svg>';
    const ring = document.createElement('div');
    ring.className = 'cursor-ring';
    document.body.appendChild(dot);
    document.body.appendChild(ring);
    document.body.classList.add('cursor-active');

    let mx = -100, my = -100;
    let rx = -100, ry = -100;   // ring trails — dot is instant
    let seen = false;

    // Position the arrow tip DIRECTLY at the pointer (zero lag).
    function place(e) {
      mx = e.clientX;
      my = e.clientY;
      if (!seen) { rx = mx; ry = my; seen = true; }
      // arrow tip (top-left of svg) sits exactly on the pointer — no offset
      dot.style.transform = `translate3d(${mx}px, ${my}px, 0)`;
    }

    const opts = { passive: true };
    if ('onpointerrawupdate' in window) {
      window.addEventListener('pointerrawupdate', place, opts);
    }
    window.addEventListener('pointermove', place, opts);
    window.addEventListener('mousemove', place, opts);

    // Ring follows on a continuous rAF — fast, tight damp for high sensitivity
    function loop() {
      rx += (mx - rx) * 0.45;
      ry += (my - ry) * 0.45;
      ring.style.transform = `translate3d(${rx - 13}px, ${ry - 13}px, 0)`;
      requestAnimationFrame(loop);
    }
    requestAnimationFrame(loop);

    document.addEventListener('mouseleave', () => {
      dot.style.transform  = 'translate3d(-100px, -100px, 0)';
      ring.style.transform = 'translate3d(-100px, -100px, 0)';
    });

    // Hover state for interactive elements
    document.addEventListener('mouseover', e => {
      if (e.target.closest && e.target.closest('a, button, [data-cursor="hover"], input, textarea, select')) {
        dot.classList.add('is-hover');
        ring.classList.add('is-hover');
      }
    }, opts);
    document.addEventListener('mouseout', e => {
      if (e.target.closest && e.target.closest('a, button, [data-cursor="hover"], input, textarea, select')) {
        dot.classList.remove('is-hover');
        ring.classList.remove('is-hover');
      }
    }, opts);
  }
  setupCursor();

  // ─── reveal on scroll ──────────────────────────────────────
  const io = new IntersectionObserver(entries => {
    for (const e of entries) {
      if (e.isIntersecting) {
        e.target.classList.add('in');
        io.unobserve(e.target);
      }
    }
  }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.reveal').forEach(el => io.observe(el));

  // ─── page transitions ──────────────────────────────────────
  const overlay = document.createElement('div');
  overlay.className = 'page-transition';
  document.body.appendChild(overlay);

  document.addEventListener('click', e => {
    const a = e.target.closest('a');
    if (!a) return;
    const href = a.getAttribute('href');
    if (!href || href.startsWith('#') || href.startsWith('http') || a.target === '_blank') return;
    if (!href.endsWith('.html')) return;
    e.preventDefault();
    overlay.classList.add('show');
    setTimeout(() => { window.location.href = href; }, 280);
  });

  // entry animation
  document.body.classList.add('page-enter');

  // ─── theme toggle wiring ───────────────────────────────────
  document.querySelectorAll('[data-action="theme-toggle"]').forEach(b => {
    b.addEventListener('click', () => {
      const cur = document.documentElement.getAttribute('data-theme');
      setTheme(cur === 'dark' ? 'light' : 'dark');
    });
  });
  document.querySelectorAll('.seg.theme-seg button').forEach(b => {
    b.addEventListener('click', () => setTheme(b.dataset.theme));
  });

  // ─── tweaks panel (host-driven) ────────────────────────────
  let tweaksEl;
  function ensureTweaks() {
    if (tweaksEl) return tweaksEl;
    tweaksEl = document.createElement('div');
    tweaksEl.className = 'tweaks';
    tweaksEl.innerHTML = `
      <h4>Tweaks</h4>
      <div class="tweak-row">
        <label>theme</label>
        <div class="seg theme-seg">
          <button data-theme="light">light</button>
          <button data-theme="dark">dark</button>
        </div>
      </div>
    `;
    document.body.appendChild(tweaksEl);
    tweaksEl.querySelectorAll('button').forEach(b => {
      b.addEventListener('click', () => setTheme(b.dataset.theme));
    });
    applyTheme(document.documentElement.getAttribute('data-theme'));
    return tweaksEl;
  }

  window.addEventListener('message', e => {
    if (!e.data || typeof e.data !== 'object') return;
    if (e.data.type === '__activate_edit_mode') {
      ensureTweaks().classList.add('show');
    } else if (e.data.type === '__deactivate_edit_mode') {
      if (tweaksEl) tweaksEl.classList.remove('show');
    }
  });
  try { window.parent.postMessage({ type: '__edit_mode_available' }, '*'); } catch {}

  // expose for pages
  window.__apk = { setTheme };
})();
