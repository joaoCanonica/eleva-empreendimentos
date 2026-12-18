/**
 * Revelação por máscara horizontal ("a linha passando"): [data-revela] abre de 0 → 100 % da largura,
 * com escalonamento curto por --i. Sem fade-up genérico. reduced-motion: nada é escondido.
 * A classe só entra quando o script roda, então sem JS tudo aparece.
 * Observa o PAI de cada alvo: o Chrome conta o clip-path do próprio alvo e ele nunca "intersectaria".
 */
const alvos = document.querySelectorAll<HTMLElement>('[data-revela]');
if (alvos.length && !matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
  document.documentElement.classList.add('js-revela');
  const filhos = new Map<Element, HTMLElement[]>();
  alvos.forEach((a) => {
    const pai = a.parentElement ?? a;
    filhos.set(pai, [...(filhos.get(pai) ?? []), a]);
  });
  const io = new IntersectionObserver(
    (es) => {
      for (const e of es) {
        if (!e.isIntersecting) continue;
        filhos.get(e.target)?.forEach((a) => a.classList.add('revelado'));
        io.unobserve(e.target);
      }
    },
    { rootMargin: '0px 0px -12% 0px', threshold: 0 },
  );
  filhos.forEach((_, pai) => io.observe(pai));
}
