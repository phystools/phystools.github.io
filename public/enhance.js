// phystools Starlight enhancements: desktop collapsible sidebar toggle (shortcut '[')
const SIDEBAR_KEY = 'phystools-sidebar-collapsed';

function applySidebarState(collapsed) {
  document.documentElement.classList.toggle('pt-sidebar-collapsed', collapsed);
  const btn = document.querySelector('.pt-sidebar-toggle');
  if (btn) {
    btn.setAttribute('aria-expanded', String(!collapsed));
    btn.title = collapsed ? 'Expand sidebar ([)' : 'Collapse sidebar ([)';
  }
}

function initSidebarToggle() {
  if (!document.querySelector('nav.sidebar')) return;
  try {
    applySidebarState(localStorage.getItem(SIDEBAR_KEY) === '1');
  } catch (_) {}

  const titleWrap = document.querySelector('.title-wrapper');
  if (!titleWrap || document.querySelector('.pt-sidebar-toggle')) return;

  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'pt-sidebar-toggle';
  btn.setAttribute('aria-label', 'Toggle navigation sidebar');
  btn.innerHTML =
    '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<rect x="3" y="4" width="18" height="16" rx="2.5"></rect>' +
    '<line x1="9" y1="4" x2="9" y2="20"></line>' +
    '</svg>';

  btn.addEventListener('click', () => {
    const next = !document.documentElement.classList.contains('pt-sidebar-collapsed');
    applySidebarState(next);
    try {
      localStorage.setItem(SIDEBAR_KEY, next ? '1' : '0');
    } catch (_) {}
  });

  titleWrap.prepend(btn);
  applySidebarState(document.documentElement.classList.contains('pt-sidebar-collapsed'));

  if (!window.__ptSidebarKeyBound) {
    window.__ptSidebarKeyBound = true;
    document.addEventListener('keydown', (ev) => {
      if (ev.key !== '[' || ev.metaKey || ev.ctrlKey || ev.altKey) return;
      const tag = (ev.target && ev.target.tagName) || '';
      if (tag === 'INPUT' || tag === 'TEXTAREA' || (ev.target && ev.target.isContentEditable)) return;
      const b = document.querySelector('.pt-sidebar-toggle');
      if (b) b.click();
    });
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initSidebarToggle);
} else {
  initSidebarToggle();
}
document.addEventListener('astro:page-load', initSidebarToggle);
