/* Peças comuns às versões do "O que o Start faz" (14/12/2026). */
export const semMovimento = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
export const telaLarga = () => matchMedia('(min-width: 900px)').matches;

/* Quanto do elemento está à vista, descontando o que o painel claro ainda
   cobre (a dobra é revelada por baixo dele). */
export function visivel(el: HTMLElement, painel: HTMLElement | null): number {
  const r = el.getBoundingClientRect();
  const vh = innerHeight;
  const cobre = painel ? Math.max(painel.getBoundingClientRect().bottom, 0) : 0;
  return (Math.min(r.bottom, vh) - Math.max(r.top, cobre)) / Math.max(1, Math.min(r.height, vh));
}

export function aoRolar(fn: () => void) {
  let pedido = 0;
  const agenda = () => { if (!pedido) pedido = requestAnimationFrame(() => { pedido = 0; fn(); }); };
  addEventListener('scroll', agenda, { passive: true });
  addEventListener('resize', agenda, { passive: true });
  fn();
  return agenda;
}
