/* injects shared nav + footer so each page just sets data-page */
(function () {
  const PAGES = [
    { id: 'index',          href: 'index.html',          label: 'index' },
    { id: 'projects',       href: 'projects.html',       label: 'projects' },
    { id: 'writing',        href: 'writing.html',        label: 'publications' },
    { id: 'experience',     href: 'experience.html',     label: 'experience' },
    { id: 'certifications', href: 'certifications.html', label: 'certifications' },
    { id: 'gallery',        href: 'gallery.html',        label: 'gallery' },
    { id: 'reading',        href: 'reading.html',        label: 'reading' },
    { id: 'about',          href: 'about.html',          label: 'about' },
    { id: 'contact',        href: 'contact.html',        label: 'contact' },
  ];

  const current = document.body.dataset.page || 'index';

  // ─── nav ──────────────────────────────────────────────────
  const nav = document.createElement('nav');
  nav.className = 'nav';
  nav.innerHTML = `
    <div class="nav-inner">
      <a class="brand" href="index.html" aria-label="home">
        <span class="brand-dot"></span>
        <span>Sunil Duhan</span>
      </a>
      <ul class="nav-links">
        ${PAGES.filter(p => p.id !== 'index').map(p => `
          <li><a href="${p.href}" class="${p.id === current ? 'active' : ''}">${p.label.charAt(0).toUpperCase() + p.label.slice(1)}</a></li>
        `).join('')}
      </ul>
      <button class="theme-toggle" data-action="theme-toggle" aria-label="toggle theme">
        <span data-theme-icon>☾</span>
        <span data-theme-label>dark</span>
      </button>
    </div>
  `;
  document.body.insertBefore(nav, document.body.firstChild);

  // ─── footer ───────────────────────────────────────────────
  const foot = document.createElement('footer');
  foot.className = 'foot';
  const year = new Date().getFullYear();
  foot.innerHTML = `
    <div class="foot-inner">
      <div>
        <div class="foot-mark">Dr. Sunil Duhan</div>
        <div>Researcher · IIT Jodhpur · © ${year}</div>
      </div>
      <div class="foot-links">
        <a href="https://www.linkedin.com/in/sunil%20duhan%20-335028134/" target="_blank" rel="noopener" aria-label="linkedin" title="linkedin">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M20.5 2h-17A1.5 1.5 0 002 3.5v17A1.5 1.5 0 003.5 22h17a1.5 1.5 0 001.5-1.5v-17A1.5 1.5 0 0020.5 2zM8 19H5v-9h3zM6.5 8.25A1.75 1.75 0 118.3 6.5a1.78 1.78 0 01-1.8 1.75zM19 19h-3v-4.74c0-1.42-.6-2.14-1.65-2.14-1.18 0-1.85.79-1.85 2.14V19h-3v-9h2.9v1.3a3.11 3.11 0 012.7-1.4c1.55 0 3.36.86 3.36 3.66z"/></svg>
        </a>
        <a href="https://scholar.google.com/citations?user=sunilduhan" target="_blank" rel="noopener" aria-label="google scholar" title="google scholar">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M5.242 13.769L0 9.5 12 0l12 9.5-5.242 4.269C17.548 11.249 14.978 9.5 12 9.5c-2.977 0-5.548 1.748-6.758 4.269zM12 10a7 7 0 100 14 7 7 0 000-14z"/></svg>
        </a>
        <a href="https://orcid.org/0000-0000-0000-0000" target="_blank" rel="noopener" aria-label="orcid" title="orcid">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.372 0 0 5.372 0 12s5.372 12 12 12 12-5.372 12-12S18.628 0 12 0zM7.369 4.378c.525 0 .947.431.947.947 0 .525-.422.947-.947.947-.525 0-.946-.422-.946-.947 0-.516.421-.947.946-.947zm-.722 3.038h1.444v10.041H6.647V7.416zm3.562 0h3.9c3.712 0 5.344 2.653 5.344 5.025 0 2.578-2.016 5.016-5.325 5.016h-3.919V7.416zm1.444 1.303v7.444h2.297c3.272 0 4.022-2.484 4.022-3.722 0-2.016-1.284-3.722-4.097-3.722h-2.222z"/></svg>
        </a>
        <a href="https://www.researchgate.net/profile/Sunil-Duhan" target="_blank" rel="noopener" aria-label="researchgate" title="researchgate">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M19.586 0H4.414C1.977 0 0 1.977 0 4.414v15.172C0 22.023 1.977 24 4.414 24h15.172C22.023 24 24 22.023 24 19.586V4.414C24 1.977 22.023 0 19.586 0zM8.392 16.62c-2.516 0-4.555-2.039-4.555-4.555 0-2.516 2.039-4.555 4.555-4.555 1.207 0 2.34.469 3.192 1.32l-.953.953c-.598-.598-1.394-.93-2.239-.93-1.75 0-3.172 1.422-3.172 3.172s1.422 3.172 3.172 3.172c1.547 0 2.836-1.117 3.117-2.586H8.392v-1.211h4.391v.625c0 2.516-2.039 4.555-4.391 4.555zm9.578-2.797h-1.391v-2.391h-2.391v-1.39h2.39V7.66h1.391v2.382h2.39v1.39h-2.39v2.391z"/></svg>
        </a>
        <a href="mailto:sunil.2@iitj.ac.in" aria-label="email" title="email">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/></svg>
        </a>
        <a href="tel:+918826311505" aria-label="phone" title="phone">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.37 1.9.72 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.35 1.85.59 2.81.72A2 2 0 0 1 22 16.92z"/></svg>
        </a>
        <a href="https://wa.me/918826311505" target="_blank" rel="noopener" aria-label="whatsapp" title="whatsapp">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/></svg>
        </a>
      </div>
    </div>
  `;
  document.body.appendChild(foot);

  // grid bg layer
  const grid = document.createElement('div');
  grid.className = 'grid-bg';
  document.body.insertBefore(grid, document.body.firstChild);
})();
