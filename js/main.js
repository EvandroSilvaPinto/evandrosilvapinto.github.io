// Tema: segue o sistema; só guarda a escolha quando ela difere do sistema.
const meta = document.querySelector('meta[name="color-scheme"]');
const systemDark = matchMedia('(prefers-color-scheme: dark)');
const KEY = 'color-scheme';

document.querySelector('.theme-toggle').addEventListener('click', () => {
  const system = systemDark.matches ? 'dark' : 'light';
  const current = meta.content === 'light dark' ? system : meta.content;
  const target = current === 'dark' ? 'light' : 'dark';
  meta.content = target === system ? 'light dark' : target;
  try {
    if (target === system) localStorage.removeItem(KEY);
    else localStorage.setItem(KEY, target);
  } catch { /* sem armazenamento, o tema vale só para esta visita */ }
});

addEventListener('storage', (event) => {
  if (event.key === KEY || event.key === null) meta.content = event.newValue ?? 'light dark';
});

// Menu: marca a seção que está a 22% do topo da tela (o contato ocupa 80svh para alcançá-la).
const observer = new IntersectionObserver((entries) => {
  for (const { target, isIntersecting } of entries) {
    const link = document.querySelector(`.nav a[href="#${target.id}"]`);
    if (isIntersecting) link?.setAttribute('aria-current', 'true');
    else link?.removeAttribute('aria-current');
  }
}, { rootMargin: '-22% 0px -78% 0px' });
document.querySelectorAll('section[id]').forEach((section) => observer.observe(section));
