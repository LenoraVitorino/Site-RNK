/**
 * Coreografias dos patterns da Renke (laboratório, 29/11/2026).
 *
 * Pedido da Lenora: cada plano vira um pattern dinâmico, que se abre, forma
 * outras figuras e nunca para (nada de símbolo parado, nem de só montar o
 * símbolo), e o movimento representa o que o plano faz (29/11: Start é
 * ativação). As peças são sempre as barras do símbolo do plano, e só em
 * figuras limpas da grade, para nunca se embolarem (raios, anéis e
 * redemoinho foram tirados). Tudo no lugar, sem faixa correndo para o lado.
 * O pattern só anima enquanto está na tela; com "reduzir movimento" ligado,
 * fica no desenho do símbolo.
 */

const CHEGADA = 'cubic-bezier(.22,.61,.36,1)';
const VAIVEM = 'cubic-bezier(.65,0,.35,1)';

function aleatorio<T>(lista: T[]): T {
  return lista[Math.floor(Math.random() * lista.length)];
}

function embaralhar<T>(lista: T[]): T[] {
  const copia = [...lista];
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }
  return copia;
}

class Palco {
  visivel = false;
  /** Cada laço que espera (coreografia, vidro) guarda o seu próprio aviso. */
  private acordar: (() => void)[] = [];

  /** Espera `ms` e, se o pattern saiu da tela, segura até ele voltar. */
  async esperar(ms: number) {
    await new Promise((r) => setTimeout(r, ms));
    while (!this.visivel) await new Promise<void>((r) => this.acordar.push(r));
  }

  mostrar(v: boolean) {
    this.visivel = v;
    if (v) this.acordar.splice(0).forEach((r) => r());
  }
}

/* ---------------- Planos ---------------- */

interface Alvo {
  a: number;
  s?: number;
  dx?: number;
  dy?: number;
  o?: number;
}

class Barra {
  base: number;
  q: number;
  x: number;
  y: number;
  /** Posição na grade de quadrantes (1 = um quadrante de 100). */
  gx: number;
  gy: number;
  /** Coluna e linha inteiras do quadrante. */
  ci: number;
  cj: number;
  /** Módulo a que a barra pertence. */
  mc: number;
  ml: number;
  a: number;
  /** Metade do símbolo: "a" é a branca, "b" a amarela. */
  metade: 'a' | 'b';
  constructor(public el: SVGRectElement, passo: number) {
    const m = el.closest('.pt-m') as SVGGElement;
    this.mc = Number(m.dataset.c);
    this.ml = Number(m.dataset.l);
    this.base = Number(el.dataset.a);
    this.q = Number(el.dataset.q);
    this.metade = el.classList.contains('pt-b--b') ? 'b' : 'a';
    this.x = Number(el.dataset.x);
    this.y = Number(el.dataset.y);
    this.gx = (this.mc * passo + passo / 2 + this.x) / 100;
    this.gy = (this.ml * passo + passo / 2 + this.y) / 100;
    this.ci = this.mc * 2 + (this.q % 2);
    this.cj = this.ml * 2 + (this.q < 2 ? 0 : 1);
    this.a = this.base;
    this.estado = { a: this.base, s: 1, dx: 0, dy: 0, o: 1 };
  }

  /**
   * Leva a barra ao alvo. Como a barra é simétrica, o ângulo vale de 180 em
   * 180: ela gira pelo caminho mais curto, a não ser que `giro` peça uma
   * volta a mais.
   */
  ir(alvo: Alvo, d: number, t: number, e = VAIVEM, giro = 0) {
    let a = alvo.a;
    while (a - this.a > 90) a -= 180;
    while (this.a - a > 90) a += 180;
    const anterior = this.estado;
    this.a = a + giro;
    const { s = 1, dx = 0, dy = 0, o = 1 } = alvo;
    this.estado = { a: this.a, s, dx, dy, o };
    this.el.style.transition =
      t === 0 ? 'none' : `transform ${t}ms ${e} ${d}ms, opacity ${t}ms ${e} ${d}ms, fill 1400ms ${VAIVEM}`;
    this.el.style.transform = `translate(${dx}px, ${dy}px) rotate(${this.a}deg) scale(${s}, 1)`;
    this.el.style.opacity = String(o);
    // No tom "acende", a peça fica amarela só enquanto trabalha: quando gira,
    // anda, cresce ou acende. Parada ou apagando, volta ao grafite.
    const trabalha =
      t > 0 &&
      (anterior.a !== this.a || anterior.s !== s || anterior.dx !== dx || anterior.dy !== dy || o > anterior.o);
    if (trabalha) this.trabalhar(d, t);
  }

  /** Marca a peça como trabalhando (amarela no tom "acende") por um tempo. */
  trabalhar(d: number, t: number) {
    const fim = performance.now() + d + t * 0.8;
    this.fimTrabalho = Math.max(this.fimTrabalho, fim);
    setTimeout(() => this.el.classList.add('pt-b--viva'), d);
    setTimeout(() => {
      if (performance.now() >= this.fimTrabalho - 20) this.el.classList.remove('pt-b--viva');
    }, d + t * 0.8);
  }
  estado = { a: 0, s: 1, dx: 0, dy: 0, o: 1 };
  fimTrabalho = 0;
}

/** Atraso de onda a partir de um ponto (em quadrantes). */
const distancia = (b: Barra, x: number, y: number) => Math.hypot(b.gx - x, b.gy - y);

/** Ângulo do símbolo do próprio plano, com o giro que a barra já acumulou. */
const noSimbolo = (b: Barra): Alvo => ({ a: b.base });

/** Grupo de cada módulo, para o cata-vento do Start girar inteiro. */
class Modulo {
  giro = 0;
  constructor(public el: SVGGElement) {}
  girar(graus: number, d: number, t: number) {
    this.giro += graus;
    this.el.style.transition = `transform ${t}ms ${VAIVEM} ${d}ms`;
    this.el.style.transform = `rotate(${this.giro}deg)`;
  }
}

interface Grade {
  el: HTMLElement;
  barras: Barra[];
  modulos: Map<string, Modulo>;
  /** Largura e altura, em quadrantes. */
  w: number;
  h: number;
  /** Quanto tempo a onda leva por quadrante (a travessia toda dá ~2,6 s). */
  ritmo: number;
}

/* ---- Figuras limpas: as barras nunca se encostam ---- */

const losango = (b: Barra) => ((b.ci + b.cj) % 2 ? -45 : 45);
const figura = {
  simbolo: noSimbolo,
  losangos: (b: Barra): Alvo => ({ a: losango(b) }),
  xis: (b: Barra): Alvo => ({ a: -losango(b) }),
  trama: (b: Barra): Alvo => ({ a: (b.ci + b.cj) % 2 ? 0 : 90 }),
  sobe: (): Alvo => ({ a: -45 }),
  desce: (): Alvo => ({ a: 45 }),
  /** Losangos abertos: as quatro barras de cada módulo se afastam do centro. */
  abertos: (b: Barra): Alvo => ({ a: b.base, dx: Math.sign(b.x) * 22, dy: Math.sign(b.y) * 22, s: 0.78 }),
};

/** Aplica uma figura em onda e espera o bastante para a próxima emendar nela. */
async function onda(
  g: Grade,
  p: Palco,
  alvo: (b: Barra) => Alvo,
  atraso: (b: Barra) => number,
  { t = 2000, e = VAIVEM, giro = 0, emenda = 0.8 }: { t?: number; e?: string; giro?: number; emenda?: number } = {},
) {
  let maior = 0;
  for (const b of g.barras) {
    const d = atraso(b);
    maior = Math.max(maior, d);
    b.ir(alvo(b), d, t, e, giro);
  }
  await p.esperar(maior * emenda + t * 0.85);
}

/**
 * Construção: as peças chegam de fora, pequenas e apagadas, e montam o
 * símbolo módulo a módulo, uma barra depois da outra. As direções de entrada
 * são as mesmas da montagem dos símbolos no palco dos planos da home
 * (docs/04-design/planos-movimento.md).
 */
async function construir(g: Grade, p: Palco, entrada: (b: Barra) => [number, number], ordem: (b: Barra) => number) {
  const quadros = emQuadros(g);
  // Nos quadros, cada quadro troca de tom agora, com as barras fora dele.
  if (quadros) trocarTons(g);
  for (const b of g.barras) {
    const [dx, dy] = quadros ? peloEixo(b, b.base) : entrada(b);
    b.ir({ a: b.a, dx, dy, s: quadros ? 1 : 0.3, o: quadros ? 1 : 0 }, 0, 0);
  }
  await p.esperar(60);
  await onda(g, p, noSimbolo, (b) => ordem(b) + b.q * 120, { t: 1600, e: CHEGADA, emenda: 1 });
}

/* ---- Variante "quadros" (linguagem da hero do Start, PR #14) ---- */

const emQuadros = (g: Grade) => g.el.classList.contains('pt--quadros');

/** Deslocamento pelo próprio eixo da barra, para fora do quadro. */
function peloEixo(b: Barra, angulo = b.a): [number, number] {
  const r = (angulo * Math.PI) / 180;
  const ux = Math.cos(r);
  const uy = Math.sin(r);
  const radial = b.x * ux + b.y * uy;
  const lado = Math.abs(radial) > 1 ? Math.sign(radial) : b.q % 2 ? -1 : 1;
  return [ux * lado * 170, uy * lado * 170];
}

/** Cada quadro passa ao tom seguinte: amarelo → escuro → papel. Vizinhos seguem diferentes. */
function trocarTons(g: Grade) {
  g.el.querySelectorAll<SVGGElement>('.pt-mod').forEach((m) => {
    const tom = (Number(m.dataset.tom) + 1) % 3;
    m.classList.remove('pt-q--0', 'pt-q--1', 'pt-q--2');
    m.classList.add(`pt-q--${tom}`);
    m.dataset.tom = String(tom);
  });
}

/** Desconstrução: as peças saem pelo caminho contrário e somem. */
async function desconstruir(g: Grade, p: Palco, saida: (b: Barra) => [number, number], ordem: (b: Barra) => number) {
  const quadros = emQuadros(g);
  await onda(
    g,
    p,
    (b) => {
      const [dx, dy] = quadros ? peloEixo(b) : saida(b);
      return quadros ? { a: b.a, dx, dy } : { a: b.a, dx, dy, s: 0.3, o: 0 };
    },
    (b) => ordem(b) + (3 - b.q) * 90,
    { t: 1400, emenda: 1 },
  );
  await p.esperar(500);
}

/**
 * Cada plano monta o próprio símbolo, transforma o campo em outras figuras
 * que contam o que ele faz e desmonta, para montar de novo. Planos descritos
 * em docs/01-estrategia/estrutura-do-grupo-e-produtos.md.
 */
const coreografias: Record<string, (g: Grade, p: Palco) => Promise<void>> = {
  /**
   * Start — ativação. A partir de um ponto, cada cata-vento se monta: a
   * metade amarela chega por baixo e pela esquerda, a branca por cima e pela
   * direita. Montado, ele gira como uma chave, inclina, volta e se recolhe
   * para o centro. O próximo ciclo começa de outro ponto.
   */
  async start(g, p) {
    const { modulos, w, h, ritmo } = g;
    const pontos = [[w / 2, h / 2], [w * 0.18, h * 0.3], [w * 0.82, h * 0.7], [w * 0.7, h * 0.2]];
    for (let i = 0; ; i = (i + 1) % pontos.length) {
      const [x, y] = pontos[i];
      const d = (b: Barra) => distancia(b, x, y) * ritmo;
      await construir(g, p, (b) => (b.metade === 'b' ? [-34, 34] : [34, -34]), d);
      await p.esperar(700);
      // A chave gira: um quarto de volta em onda a partir do ponto.
      const girar = async (graus: number) => {
        const atrasos = new Map<Modulo, number>();
        for (const b of g.barras) {
          const m = modulos.get(`${b.mc},${b.ml}`)!;
          atrasos.set(m, Math.min(atrasos.get(m) ?? Infinity, d(b)));
          b.trabalhar(d(b), 2200);
        }
        atrasos.forEach((a, m) => m.girar(graus, a, 2200));
        await p.esperar(Math.max(...atrasos.values()) * 0.8 + 2000);
      };
      await girar(90);
      await girar(45); // o cata-vento inclinado vira um X
      await girar(-45);
      const longe = Math.max(...g.barras.map(d));
      await desconstruir(g, p, (b) => [-b.x * 0.55, -b.y * 0.55], (b) => longe - d(b));
    }
  },

  /**
   * Core — integração. A metade branca desce e a amarela sobe; elas se
   * encontram e formam o X. Depois o campo se divide em duas correntes, uma em
   * cada sentido, que se cruzam no meio e viram o X de novo; os losangos se
   * abrem e fecham, a grade vira trama e volta.
   */
  async core(g, p) {
    const { w, h, ritmo } = g;
    const dc = (b: Barra) => distancia(b, w / 2, h / 2) * ritmo;
    for (;;) {
      await construir(g, p, (b) => [0, b.q < 2 ? -40 : 40], dc);
      await p.esperar(900);
      // Duas correntes, cada uma num sentido, chegando até o meio.
      await onda(g, p, (b) => (b.gx < w / 2 ? figura.sobe() : figura.desce()), (b) => Math.min(b.gx, w - b.gx) * ritmo * 1.1);
      await onda(g, p, noSimbolo, dc);
      await onda(g, p, figura.abertos, dc, { t: 1600 });
      await onda(g, p, noSimbolo, dc, { t: 1600 });
      await onda(g, p, figura.trama, (b) => (b.gx + b.gy) * ritmo * 0.6);
      await onda(g, p, noSimbolo, (b) => (b.gx + b.gy) * ritmo * 0.6);
      const longe = Math.max(...g.barras.map(dc));
      await desconstruir(g, p, (b) => [0, b.q < 2 ? -40 : 40], (b) => longe - dc(b));
    }
  },

  /**
   * Scale — crescimento. As setas se montam de baixo para cima, as peças
   * chegando por baixo. O campo sobe em degraus, abre em losangos e volta às
   * setas, sempre em ondas que sobem. Por fim, as peças saem por cima.
   */
  async scale(g, p) {
    const { w, h, ritmo } = g;
    const db = (b: Barra) => ((h - b.gy) * 1.1 + Math.abs(b.gx - w / 2) * 0.35) * ritmo;
    for (;;) {
      await construir(g, p, () => [0, 50], db);
      await p.esperar(600);
      for (let vez = 0; vez < 2; vez++) {
        for (const b of g.barras) {
          const d = (h - b.gy) * ritmo * 0.9;
          b.ir({ a: b.base, dy: -16 }, d, 900, VAIVEM);
          setTimeout(() => b.ir({ a: b.base, dy: 0 }, 0, 1100, VAIVEM), d + 900);
        }
        await p.esperar(h * ritmo * 0.9 + 1900);
      }
      await onda(g, p, figura.losangos, db);
      await onda(g, p, noSimbolo, db);
      await desconstruir(g, p, () => [0, -50], (b) => b.gy * ritmo);
    }
  },

  /**
   * Run — manutenção. As setas se montam da esquerda para a direita. Uma
   * cadência passa e cada barra dá meia-volta no lugar; uma peça ou outra sai
   * do lugar, e a cadência seguinte acerta tudo. O campo vira X e volta.
   */
  async run(g, p) {
    const { w, ritmo } = g;
    const de = (b: Barra) => b.gx * ritmo;
    for (;;) {
      await construir(g, p, () => [-50, 0], de);
      await p.esperar(600);
      await onda(g, p, noSimbolo, (b) => de(b) * 0.9, { giro: 180, t: 1700 });
      // A desordem que aparece sozinha.
      const soltas = embaralhar(g.barras).slice(0, Math.max(3, Math.round(g.barras.length * 0.12)));
      soltas.forEach((b, i) => {
        const lado = Math.random() < 0.5 ? -1 : 1;
        b.ir({ a: b.a + lado * (14 + Math.random() * 8), s: 0.86, o: 0.55, dy: lado * 5 }, i * 240, 2400, VAIVEM);
      });
      await p.esperar(soltas.length * 240 + 1200);
      // A cadência passa e acerta tudo.
      await onda(g, p, noSimbolo, (b) => de(b) * 0.9, { giro: 180, t: 1700 });
      await onda(g, p, figura.xis, de);
      await onda(g, p, noSimbolo, de);
      await desconstruir(g, p, () => [50, 0], de);
    }
  },

  /**
   * Full — a jornada inteira. Metade de cima desce, metade de baixo sobe, e
   * os losangos se fecham de um canto ao outro. Depois abrem e fecham numa
   * onda que atravessa a grade, viram X, voltam a ser losangos e se abrem
   * para recomeçar do outro canto.
   */
  async full(g, p) {
    const { w, h, ritmo } = g;
    const cantos = [[0, 0], [w, h], [w, 0], [0, h]];
    for (let i = 0; ; i = (i + 2) % cantos.length) {
      const [x, y] = cantos[i];
      const [x2, y2] = cantos[i + 1];
      const d1 = (b: Barra) => distancia(b, x, y) * ritmo * 0.75;
      const d2 = (b: Barra) => distancia(b, x2, y2) * ritmo * 0.75;
      await construir(g, p, (b) => [0, b.q < 2 ? -40 : 40], d1);
      await p.esperar(700);
      for (const d of [d2, d1]) {
        for (const b of g.barras) {
          b.ir(figura.abertos(b), d(b), 1500, VAIVEM);
          setTimeout(() => b.ir(noSimbolo(b), 0, 1700, VAIVEM), d(b) + 1500);
        }
        await p.esperar(Math.max(...g.barras.map(d)) + 3300);
      }
      await onda(g, p, figura.xis, (b) => distancia(b, w / 2, h / 2) * ritmo);
      await onda(g, p, noSimbolo, (b) => distancia(b, w / 2, h / 2) * ritmo);
      await desconstruir(g, p, (b) => [Math.sign(b.x) * 30, Math.sign(b.y) * 30], d2);
    }
  },
};

function montarPlano(el: HTMLElement): Grade {
  const passo = Number(el.dataset.passo);
  const barras = [...el.querySelectorAll<SVGRectElement>('.pt-b')].map((r) => new Barra(r, passo));
  const modulos = new Map<string, Modulo>();
  el.querySelectorAll<SVGGElement>('.pt-m').forEach((m) => modulos.set(`${m.dataset.c},${m.dataset.l}`, new Modulo(m)));
  const w = (Number(el.dataset.colunas) * passo) / 100;
  const h = (Number(el.dataset.linhas) * passo) / 100;
  return { el, barras, modulos, w, h, ritmo: 2600 / Math.max(w, h) };
}

async function rodarPlano(el: HTMLElement, p: Palco) {
  await coreografias[el.dataset.pattern!](montarPlano(el), p);
}

/* ---------------- Pilares ---------------- */

class Icone {
  c: number;
  l: number;
  tracos: SVGGeometryElement[];
  constructor(public el: SVGGElement) {
    this.c = Number(el.dataset.c);
    this.l = Number(el.dataset.l);
    this.tracos = [...el.children] as SVGGeometryElement[];
  }
  ir({ o, y, desenho, d = 0, t = 1600, e = CHEGADA }: { o?: number; y?: number; desenho?: number; d?: number; t?: number; e?: string }) {
    this.el.style.transition = t === 0 ? 'none' : `opacity ${t}ms ${e} ${d}ms, transform ${t}ms ${e} ${d}ms`;
    if (o !== undefined) this.el.style.opacity = String(o);
    if (y !== undefined) this.el.style.transform = `translate(0px, ${y}px)`;
    if (desenho !== undefined) {
      this.tracos.forEach((tr, i) => {
        tr.style.transition = t === 0 ? 'none' : `stroke-dashoffset ${t}ms ${e} ${d + i * 140}ms`;
        tr.style.strokeDashoffset = String(1 - desenho);
      });
    }
  }
}

function montarPilar(el: HTMLElement) {
  const icones = [...el.querySelectorAll<SVGGElement>('.pt-i')].map((i) => new Icone(i));
  return { icones, colunas: Number(el.dataset.colunas), linhas: Number(el.dataset.linhas) };
}
type GradePilar = ReturnType<typeof montarPilar>;

/** Desenha em onda e apaga em onda, sem pausa longa. */
async function redesenhar(g: GradePilar, p: Palco, atraso: (i: Icone) => number) {
  const maior = () => Math.max(...g.icones.map(atraso));
  for (;;) {
    g.icones.forEach((i) => i.ir({ desenho: 1, o: 1, d: atraso(i), t: 1700 }));
    await p.esperar(maior() + 2400);
    g.icones.forEach((i) => i.ir({ desenho: 0, o: 0.15, d: atraso(i), t: 1500, e: VAIVEM }));
    await p.esperar(maior() + 1600);
  }
}

const coreografiasPilar: Record<string, (g: GradePilar, p: Palco) => Promise<void>> = {
  conexao: (g, p) => {
    g.icones.forEach((i) => i.ir({ desenho: 0, t: 0 }));
    return redesenhar(g, p, (i) => (i.c + i.l) * 200);
  },
  crm: async (g, p) => {
    const topo = g.linhas - 1;
    g.icones.forEach((i) => i.ir({ o: 0, y: 5, t: 0 }));
    for (;;) {
      g.icones.forEach((i) => i.ir({ o: 1, y: 0, d: (topo - i.l) * 300 + i.c * 45, t: 1600 }));
      await p.esperar(topo * 300 + 3000);
      g.icones.forEach((i) => i.ir({ o: 0, y: -4, d: i.l * 120, t: 1300, e: VAIVEM }));
      await p.esperar(topo * 120 + 1500);
      g.icones.forEach((i) => i.ir({ y: 5, t: 0 }));
      await p.esperar(60);
    }
  },
  automacao: async (g, p) => {
    g.icones.forEach((i) => i.ir({ o: 0, t: 0 }));
    embaralhar(g.icones).forEach((i, n) => i.ir({ o: 0.3, d: n * 40, t: 1400 }));
    await p.esperar(1600);
    for (;;) {
      const i = aleatorio(g.icones);
      i.el.classList.add('pt-i--aceso');
      i.ir({ o: 1, t: 700 });
      await p.esperar(520);
      setTimeout(() => {
        i.el.classList.remove('pt-i--aceso');
        i.ir({ o: 0.3, t: 1800, e: VAIVEM });
      }, 800);
    }
  },
  decisao: (g, p) => {
    g.icones.forEach((i) => i.ir({ desenho: 0, t: 0 }));
    return redesenhar(g, p, (i) => i.c * 220 + i.l * 60);
  },
  posicionamento: async (g, p) => {
    const cx = (g.colunas - 1) / 2;
    const cy = (g.linhas - 1) / 2;
    const dist = (i: Icone) => Math.hypot(i.c - cx, i.l - cy);
    const centro = g.icones.reduce((a, b) => (dist(b) < dist(a) ? b : a));
    g.icones.forEach((i) => i.ir({ o: 0, t: 0 }));
    g.icones.forEach((i) => i.ir({ o: i === centro ? 1 : 0.25, d: dist(i) * 200, t: 1600 }));
    await p.esperar(2000);
    for (;;) {
      g.icones.forEach((i) => {
        if (i === centro) return;
        i.ir({ o: 0.85, d: dist(i) * 240, t: 900 });
        setTimeout(() => i.ir({ o: 0.25, t: 1700, e: VAIVEM }), dist(i) * 240 + 900);
      });
      await p.esperar(Math.max(...g.icones.map(dist)) * 240 + 1800);
    }
  },
};

/* ---------------- Vidro ---------------- */

async function passearVidro(el: HTMLElement, p: Palco) {
  const vidro = el.querySelector<HTMLElement>('.pt-vidro');
  if (!vidro) return;
  const colunas = Number(el.dataset.colunas);
  const linhas = Number(el.dataset.linhas);
  let pos = [Math.min(colunas - 1, Math.round(colunas * 0.7)), Math.max(0, linhas - 2)];
  // O SVG corta as sobras ("slice"): o vidro acompanha o tamanho real do módulo na tela.
  const svg = el.querySelector('svg')!;
  const passo = Number(el.dataset.passo);
  const pousar = (t: number) => {
    const vb = svg.viewBox.baseVal;
    const { width: W, height: H } = el.getBoundingClientRect();
    const k = Math.max(W / vb.width, H / vb.height);
    const lado = passo * k;
    const ox = (W - vb.width * k) / 2 - vb.x * k;
    const oy = (H - vb.height * k) / 2 - vb.y * k;
    vidro.style.width = `${lado}px`;
    vidro.style.height = `${lado}px`;
    vidro.style.transition = t ? `transform ${t}ms ${VAIVEM}` : 'none';
    vidro.style.transform = `translate(${ox + pos[0] * lado}px, ${oy + pos[1] * lado}px)`;
  };
  /** Só anda para módulos que aparecem inteiros (no celular o SVG corta as laterais). */
  const cabe = (c: number) => {
    const vb = svg.viewBox.baseVal;
    const { width: W, height: H } = el.getBoundingClientRect();
    const k = Math.max(W / vb.width, H / vb.height);
    const ox = (W - vb.width * k) / 2 - vb.x * k;
    return ox + c * passo * k >= -1 && ox + (c + 1) * passo * k <= W + 1;
  };
  while (!cabe(pos[0]) && pos[0] > 0) pos = [pos[0] - 1, pos[1]];
  pousar(0);
  for (;;) {
    await p.esperar(3800);
    const opcoes = [
      [pos[0] + 1, pos[1]],
      [pos[0] - 1, pos[1]],
      [pos[0], pos[1] + 1],
      [pos[0], pos[1] - 1],
    ].filter(([c, l]) => c >= 0 && l >= 0 && c < colunas && l < linhas && cabe(c));
    if (opcoes.length) pos = aleatorio(opcoes);
    pousar(2800);
  }
}

/* ---------------- Ao passar o mouse (menu) ---------------- */

function prepararAoPassar(el: HTMLElement) {
  const gatilho = (el.closest('a, button, [data-pt-gatilho]') as HTMLElement) ?? el;
  if (!el.classList.contains('pt--plano')) return;
  const { barras } = montarPlano(el);
  const sequencia: ((b: Barra) => Alvo)[] = [() => ({ a: -45 }), () => ({ a: 45 }), noSimbolo];
  let rodando = false;
  gatilho.addEventListener('mouseenter', async () => {
    if (rodando) return;
    rodando = true;
    for (const figura of sequencia) {
      barras.forEach((b, i) => b.ir(figura(b), i * 45, 1100));
      await new Promise((r) => setTimeout(r, 1000));
    }
    rodando = false;
  });
}

/* ---------------- Início ---------------- */

const iniciados = new WeakSet<HTMLElement>();

export function iniciarPatterns() {
  const quieto = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll<HTMLElement>('.pt[data-pattern]').forEach((el) => {
    if (iniciados.has(el)) return;
    iniciados.add(el);
    if (quieto) return;
    if (el.dataset.aoPassar !== undefined) return prepararAoPassar(el);
    if (el.dataset.parado !== undefined) return;

    const palco = new Palco();
    const rodar = el.classList.contains('pt--plano')
      ? () => void rodarPlano(el, palco)
      : () => void coreografiasPilar[el.dataset.pattern!](montarPilar(el), palco);

    let comecou = false;
    new IntersectionObserver(
      ([entrada]) => {
        palco.mostrar(entrada.isIntersecting);
        if (entrada.isIntersecting && !comecou) {
          comecou = true;
          rodar();
          void passearVidro(el, palco);
        }
      },
      { threshold: 0.15 },
    ).observe(el);
  });
}
