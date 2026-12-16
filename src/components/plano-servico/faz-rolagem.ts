/* Rolagem dos testes do "O que o plano faz" que se organizam (14/12/2026).
   A dobra é revelada pelo painel claro que sobe; o progresso vai de 0 (o
   painel ainda cobre quase tudo) a 1 (a dobra inteira à vista). Fora da
   página do plano (o laboratório com os cinco planos), vale a posição da
   própria seção. */
export const limita = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const suave = (t: number) => t * t * (3 - 2 * t);
/* freio longo: sai rápido e assenta devagar */
export const assenta = (t: number) => 1 - Math.pow(1 - t, 3);

export function progressoRevela(sec: HTMLElement, ini = 0.82, fim = 0.04): number {
  const vh = innerHeight;
  const painel = sec.closest('.sv')?.querySelector<HTMLElement>('.sv-claro') ?? null;
  const topo = sec.getBoundingClientRect().top;
  const ancora = painel ? Math.max(painel.getBoundingClientRect().bottom, topo) : topo;
  return limita((ini * vh - ancora) / ((ini - fim) * vh));
}

/* sorteio que se repete igual a cada visita (a bagunça é sempre a mesma) */
export function sorteio(semente: number) {
  let s = semente >>> 0 || 1;
  return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
}
