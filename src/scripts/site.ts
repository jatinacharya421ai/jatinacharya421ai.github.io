// Reveal once when an element enters the viewport. Never leaves content hidden.
(() => {
  const targets = document.querySelectorAll<HTMLElement>('[data-reveal], .bars');
  if (!('IntersectionObserver' in window)) {
    targets.forEach((el) => el.classList.add('is-in'));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('is-in');
        io.unobserve(entry.target);
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.05 },
  );
  targets.forEach((el) => io.observe(el));
  window.addEventListener('load', () =>
    setTimeout(() => {
      targets.forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top < innerHeight && r.bottom > 0) el.classList.add('is-in');
      });
    }, 2500),
  );
})();

// Phone menu.
(() => {
  const button = document.querySelector<HTMLButtonElement>('[data-menu]');
  const nav = document.getElementById('head-nav');
  if (!button || !nav) return;
  button.hidden = false;
  const set = (open: boolean) => {
    button.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('is-open', open);
  };
  button.addEventListener('click', () => set(button.getAttribute('aria-expanded') !== 'true'));
  nav.addEventListener('click', (event) => {
    if ((event.target as HTMLElement).closest('a')) set(false);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && button.getAttribute('aria-expanded') === 'true') {
      set(false);
      button.focus();
    }
  });
})();

// Contact: copy the email address, for people without a mail app set up.
(() => {
  document.querySelectorAll<HTMLButtonElement>('[data-copy]').forEach((button) => {
    if (!navigator.clipboard) return;
    button.hidden = false;
    button.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(button.dataset.copy!);
        button.textContent = 'Copied';
      } catch {
        button.textContent = 'Copy failed';
      }
      setTimeout(() => (button.textContent = 'Copy'), 2000);
    });
  });
})();

// Colour theme: follows the system until the visitor picks one; the choice is kept per visitor.
(() => {
  const menu = document.querySelector<HTMLElement>('[data-themes]');
  if (!menu) return;
  menu.hidden = false;
  const root = document.documentElement;
  const toggle = menu.querySelector<HTMLButtonElement>('[data-theme-toggle]')!;
  const list = menu.querySelector<HTMLElement>('#theme-list')!;
  const buttons = [...list.querySelectorAll<HTMLButtonElement>('[data-theme-set]')];
  const show = () => {
    const current = root.dataset.theme || 'auto';
    buttons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.themeSet === current)));
  };
  const open = (yes: boolean) => {
    toggle.setAttribute('aria-expanded', String(yes));
    list.hidden = !yes;
  };
  show();
  toggle.addEventListener('click', () => open(list.hidden));
  list.addEventListener('click', (event) => {
    const button = (event.target as HTMLElement).closest<HTMLButtonElement>('[data-theme-set]');
    if (!button) return;
    const theme = button.dataset.themeSet!;
    if (theme === 'auto') delete root.dataset.theme;
    else root.dataset.theme = theme;
    try {
      if (theme === 'auto') localStorage.removeItem('theme');
      else localStorage.setItem('theme', theme);
    } catch {}
    show();
  });
  document.addEventListener('click', (event) => {
    if (!list.hidden && !menu.contains(event.target as Node)) open(false);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !list.hidden) {
      open(false);
      toggle.focus();
    }
  });
})();

// Demo: IrriGo's zones, simplified.
document.querySelectorAll<HTMLElement>('[data-demo="zones"]').forEach((demo) => {
  const inputs = [...demo.querySelectorAll<HTMLInputElement>('[data-zone]')];
  const out = (name: string) => demo.querySelector<HTMLElement>(`[data-out="${name}"]`)!;
  const update = () => {
    inputs.forEach((i) => (demo.querySelector(`[data-show="${i.dataset.zone}"]`)!.textContent = i.value));
    const dry = inputs.filter((i) => +i.value < 35).map((i) => i.dataset.zone!);
    const names = dry.length > 1 ? `${dry.slice(0, -1).join(', ')} and ${dry.at(-1)}` : dry[0];
    out('base').textContent = !dry.length ? 'All zones have enough water' : `Zone${dry.length > 1 ? 's' : ''} ${names} ${dry.length > 1 ? 'are' : 'is'} dry`;
    out('robot').textContent = !dry.length ? 'Keeps patrolling' : `Drives to zone${dry.length > 1 ? 's' : ''} ${names}, runs the pump, resumes patrol`;
  };
  demo.addEventListener('input', update);
  update();
});
