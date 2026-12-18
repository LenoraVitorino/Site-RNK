/**
 * Geometria dos patterns da Renke (29/11/2026).
 *
 * Tudo sai dos símbolos oficiais em public/icones:
 * - Planos Core, Scale, Run e Full: quatro barras arredondadas a 45°, uma em
 *   cada quadrante de uma grade 2×2. O que muda de um plano para o outro é só
 *   a inclinação de cada barra ( / ou \ ) e qual metade é branca ou amarela.
 *   Medidas tiradas do SVG (viewBox 1080): quadrante de 292, barra de
 *   363 × 97, canto 15,32. Aqui o quadrante vale 100.
 * - Plano Start: quatro barras retas em cata-vento (271 × 97, a 171 do centro).
 * - Pilares: os traços dos ícones pilar-01..05 (grade de 24).
 */

export type Plano = 'start' | 'core' | 'scale' | 'run' | 'full';
export type Pilar = 'conexao' | 'crm' | 'automacao' | 'decisao' | 'posicionamento';

/** Metade "a" é a branca do símbolo; "b" é a amarela. */
export type Metade = 'a' | 'b';

export interface Barra {
  /** Centro da barra em relação ao centro do módulo. */
  x: number;
  y: number;
  /** Ângulo em graus (0 = deitada). */
  a: number;
  /** Comprimento. */
  c: number;
  metade: Metade;
  /** Quadrante: 0 sup. esq., 1 sup. dir., 2 inf. esq., 3 inf. dir. */
  q: number;
}

const BARRA_DIAGONAL = 124; // 363 / 292 × 100
const BARRA_RETA = 93; // 271 / 292 × 100
export const LARGURA_BARRA = 33; // 97 / 292 × 100
export const RAIO_BARRA = 5.2; // 15,32 / 292 × 100

const B = -45; // barra "/"
const C = 45; // barra "\"
const quad = [
  [-50, -50],
  [50, -50],
  [-50, 50],
  [50, 50],
];

/** Inclinação e metade de cada quadrante, conferidas nos SVGs oficiais. */
const diagonais: Record<Exclude<Plano, 'start'>, [number, Metade][]> = {
  core: [[C, 'a'], [B, 'a'], [B, 'b'], [C, 'b']], // X: V branco sobre Λ amarelo
  scale: [[B, 'a'], [C, 'a'], [B, 'b'], [C, 'b']], // duas setas para cima
  run: [[C, 'a'], [C, 'b'], [B, 'a'], [B, 'b']], // duas setas para a frente
  full: [[B, 'b'], [C, 'b'], [C, 'a'], [B, 'a']], // losango fechado
};

export function barrasDoPlano(plano: Plano): Barra[] {
  if (plano === 'start') {
    // Cata-vento: centros tirados do SVG ((537,711), (368,542), (543,369), (712,538)).
    return [
      { x: 1, y: -58.5, a: 90, c: BARRA_RETA, metade: 'a', q: 0 },
      { x: 58.5, y: -0.6, a: 0, c: BARRA_RETA, metade: 'a', q: 1 },
      { x: -59, y: 0.6, a: 0, c: BARRA_RETA, metade: 'b', q: 2 },
      { x: -1, y: 58.5, a: 90, c: BARRA_RETA, metade: 'b', q: 3 },
    ];
  }
  return diagonais[plano].map(([a, metade], q) => ({
    x: quad[q][0],
    y: quad[q][1],
    a,
    c: BARRA_DIAGONAL,
    metade,
    q,
  }));
}

/** Passo entre módulos. O Start pede folga para as pontas não se tocarem. */
export const passoDoPlano = (plano: Plano) => (plano === 'start' ? 236 : 200);

/**
 * O que cada pattern conta, a partir do que cada plano faz
 * (docs/01-estrategia/estrutura-do-grupo-e-produtos.md).
 */
export const planos: { slug: Plano; nome: string; ideia: string; movimento: string }[] = [
  { slug: 'start', nome: 'Revena Start', ideia: 'Ativação: organiza o processo comercial do zero.', movimento: 'A operação está apagada. Um pulso acende as peças e cada cata-vento dá um quarto de volta, como uma chave girando.' },
  { slug: 'core', nome: 'Revena Core', ideia: 'Integração: marketing, comercial e dados como uma coisa só.', movimento: 'Duas correntes entram por lados opostos, cada uma num sentido, e se cruzam no meio formando o X.' },
  { slug: 'scale', nome: 'Revena Scale', ideia: 'Crescimento por todos os lados: atrair, converter e reativar.', movimento: 'As setas nascem no pé e se espalham para cima e para os lados; formado o campo, ele sobe em degraus.' },
  { slug: 'run', nome: 'Revena Run', ideia: 'Manutenção: a operação não volta a bagunçar.', movimento: 'Uma peça ou outra sai do lugar; a cadência passa e acerta tudo de novo.' },
  { slug: 'full', nome: 'Revena Full', ideia: 'A jornada inteira do paciente, do primeiro contato ao retorno.', movimento: 'Os losangos se abrem e se fecham numa onda que vai de um canto ao outro.' },
];

export const pilares: { slug: Pilar; arquivo: string; nome: string; movimento: string }[] = [
  { slug: 'conexao', arquivo: 'pilar-01', nome: 'Além do tráfego pago', movimento: 'Os elos se desenham em onda, ligando um ao outro.' },
  { slug: 'crm', arquivo: 'pilar-02', nome: 'CRM que funciona', movimento: 'Os registros se empilham de baixo para cima.' },
  { slug: 'automacao', arquivo: 'pilar-03', nome: 'Atendimento automatizado', movimento: 'Um raio acende aqui e ali, sozinho.' },
  { slug: 'decisao', arquivo: 'pilar-04', nome: 'O que fazer todo mês', movimento: 'As barras crescem, coluna a coluna.' },
  { slug: 'posicionamento', arquivo: 'pilar-05', nome: 'Posicionamento', movimento: 'Um alvo no meio e o pulso que se espalha a partir dele.' },
];
