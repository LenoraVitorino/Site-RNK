/**
 * Rolagem presa das etapas (29/11/2026, laboratório): enquanto a dobra alta
 * passa, o palco fica preso e a rolagem vira um valor contínuo de 0 a n − 1.
 * Cada etapa segura o foco por um tempo e só no fim do trecho a passagem para
 * a seguinte acontece, com amortecimento. `aoMudar` recebe o valor suavizado
 * (para posições) e o índice da etapa da vez.
 */
export function presoNaRolagem(dobra: HTMLElement, n: number, aoMudar: (f: number, i: number) => void) {
  const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let alvo = 0, atual = 0, quadro = 0;
  const segura = (p: number) => {
    const bruto = p * (n - 1);
    const i = Math.min(Math.floor(bruto), n - 2);
    const frac = bruto - i;
    /* a passagem acontece entre 45% e 85% do trecho; antes e depois, o foco segura */
    const t = Math.min(Math.max((frac - 0.45) / 0.4, 0), 1);
    return i + t * t * (3 - 2 * t);
  };
  const ler = () => {
    const r = dobra.getBoundingClientRect();
    const curso = dobra.offsetHeight - innerHeight;
    const p = curso > 0 ? Math.min(Math.max(-r.top / curso, 0), 1) : 0;
    alvo = n > 1 ? segura(p) : 0;
  };
  const desenhar = () => {
    quadro = 0;
    atual += (alvo - atual) * (calmo ? 1 : 0.1);
    if (Math.abs(alvo - atual) < 0.0005) atual = alvo;
    aoMudar(atual, Math.round(atual));
    if (atual !== alvo) quadro = requestAnimationFrame(desenhar);
  };
  const rolar = () => { ler(); if (!quadro) quadro = requestAnimationFrame(desenhar); };
  addEventListener('scroll', rolar, { passive: true });
  addEventListener('resize', rolar);
  rolar();
}
