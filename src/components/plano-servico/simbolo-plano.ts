/**
 * As quatro peças do símbolo oficial de um plano (14/12/2026), lidas do
 * arquivo em public/icones/plano-<plano>-dark.svg. Serve às variações do
 * "O que o plano faz": todo símbolo de plano tem quatro peças e toda dobra
 * tem quatro frentes, então cada frente é uma peça do próprio símbolo. Nada
 * é desenhado à mão por plano: troca o arquivo, troca o desenho.
 */
export type Plano = 'start' | 'core' | 'full' | 'run' | 'scale';

export interface Peca {
  x: string; y: string; w: string; h: string;
  /** o transform original do arquivo (rotação das barras diagonais) */
  t?: string;
  /** a cor oficial da peça: papel ou amarelo da marca */
  cor: string;
  /** o centro da peça já transformada, nas coordenadas do arquivo (0–1080) */
  cx: number; cy: number;
  /** largura e altura da caixa da peça já girada, nas mesmas coordenadas */
  bw: number; bh: number;
}

const arquivos = import.meta.glob('/public/icones/plano-*-dark.svg', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;

/* o amarelo do arquivo (#f2cf31) vira o amarelo da marca, e o branco o papel */
const oficial = (c: string) => (/^#f2cf31$/i.test(c) ? 'var(--amarelo-marca)' : /^#fff(fff)?$/i.test(c) ? 'var(--papel)' : c);

/* aplica "translate(a b) rotate(g)" a um ponto (o SVG gira antes de mover) */
function transforma(px: number, py: number, t?: string): [number, number] {
  if (!t) return [px, py];
  const tr = t.match(/translate\(\s*([-\d.]+)[\s,]+([-\d.]+)\s*\)/);
  const ro = t.match(/rotate\(\s*([-\d.]+)\s*\)/);
  let x = px, y = py;
  if (ro) {
    const a = (parseFloat(ro[1]) * Math.PI) / 180;
    [x, y] = [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)];
  }
  if (tr) { x += parseFloat(tr[1]); y += parseFloat(tr[2]); }
  return [x, y];
}

export function pecasDoPlano(plano: Plano): Peca[] {
  const svg = arquivos[`/public/icones/plano-${plano}-dark.svg`] ?? '';
  const corDe: Record<string, string> = {};
  for (const m of svg.matchAll(/\.(cls-\d+)\s*\{\s*fill:\s*([^;]+);/g)) corDe[m[1]] = m[2].trim();
  const pecas = [...svg.matchAll(/<rect\b([^>]*)\/?>/g)].map((m) => {
    const at = (n: string) => m[1].match(new RegExp(`\\b${n}="([^"]*)"`))?.[1];
    const x = at('x') ?? '0', y = at('y') ?? '0', w = at('width') ?? '0', h = at('height') ?? '0', t = at('transform');
    const [cx, cy] = transforma(parseFloat(x) + parseFloat(w) / 2, parseFloat(y) + parseFloat(h) / 2, t);
    const g = ((parseFloat(t?.match(/rotate\(\s*([-\d.]+)/)?.[1] ?? '0')) * Math.PI) / 180;
    const [lw, lh] = [parseFloat(w), parseFloat(h)];
    const bw = Math.abs(lw * Math.cos(g)) + Math.abs(lh * Math.sin(g));
    const bh = Math.abs(lw * Math.sin(g)) + Math.abs(lh * Math.cos(g));
    return { x, y, w, h, t, cor: oficial(corDe[at('class') ?? ''] ?? '#fff'), cx, cy, bw, bh };
  });
  /* A ordem das frentes segue o relógio a partir do alto, para a luz andar
     em volta do símbolo e não pular de um lado para o outro. */
  const ang = (p: Peca) => (Math.atan2(p.cx - 540, -(p.cy - 540)) + 2 * Math.PI) % (2 * Math.PI);
  return pecas.sort((a, b) => ang(a) - ang(b));
}

/** O nome do plano a partir do título da dobra ("O que o Core faz"). */
export function planoDoTitulo(h2: string): Plano {
  const m = h2.match(/\b(Start|Core|Full|Run|Scale)\b/i);
  return (m ? m[1].toLowerCase() : 'start') as Plano;
}
