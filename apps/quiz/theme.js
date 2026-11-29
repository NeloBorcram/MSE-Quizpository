(() => {
  const valid = ['light', 'dark', 'neon'];
  let theme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  try { const saved = localStorage.getItem('quizpository.theme.v1'); if (valid.includes(saved)) theme = saved; } catch {}
  document.documentElement.dataset.theme = theme;
  function apply(next) {
    document.documentElement.dataset.theme = next;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', next === 'light' ? '#f5f7f4' : next === 'dark' ? '#111b19' : '#080e1d');
    document.querySelectorAll('[data-theme-choice]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.themeChoice === next)));
    try { localStorage.setItem('quizpository.theme.v1', next); } catch {}
  }
  document.addEventListener('DOMContentLoaded', () => {
    apply(theme);
    document.querySelectorAll('[data-theme-choice]').forEach(button => button.addEventListener('click', () => apply(button.dataset.themeChoice)));
  });
})();
