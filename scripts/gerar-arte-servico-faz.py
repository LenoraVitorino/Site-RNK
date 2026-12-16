# Artes de "O que o plano faz" da página de serviço (13/12/2026): as mesmas
# quatro artes isométricas de scripts/gerar-arte-start-faz.py (placas,
# camadas, cubo, barras), com o mesmo desenho e os mesmos movimentos, só com
# acabamento refinado. Escreve src/data/arte-servico-faz.ts.
# O que mudou em relação às originais (a Lenora achou o acabamento pobre):
#   - o losango amarelo solto saiu; o amarelo foi para onde tem sentido:
#     1 · o ponto onde o fio entre as placas pousa;
#     2 · a borda fina da camada de cima (a que se assenta);
#     3 · um ponto de luz que percorre a órbita;
#     4 · o topo da barra mais alta;
#   - a órbita tracejada do cubo virou um anel fino contínuo, com a metade
#     de trás atrás do cubo e mais apagada;
#   - faces opacas em três tons (o fio não aparece mais por dentro).
import json, math, os

C30 = math.cos(math.radians(30))
CX, CY = 60, 50

def iso(x, y, z, s, cx=CX, cy=CY):
    return (round(cx + (x - y) * C30 * s, 2), round(cy + (x + y) * 0.5 * s - z * s, 2))

def poly(pts):
    return 'M' + ' L'.join(f'{x} {y}' for x, y in pts) + ' Z'

def prisma(x0, y0, z0, dx, dy, dz, s, cy=CY):
    P = lambda x, y, z: iso(x, y, z, s, CX, cy)
    x1, y1, z1 = x0 + dx, y0 + dy, z0 + dz
    topo = [P(x0, y0, z1), P(x1, y0, z1), P(x1, y1, z1), P(x0, y1, z1)]
    esq = [P(x0, y1, z0), P(x1, y1, z0), P(x1, y1, z1), P(x0, y1, z1)]
    dir_ = [P(x1, y0, z0), P(x1, y1, z0), P(x1, y1, z1), P(x1, y0, z1)]
    return [['f-esq', poly(esq)], ['f-dir', poly(dir_)], ['f-topo', poly(topo)]], topo

def ponto(x, y, r):
    return f'M{x - r} {y} A{r} {r} 0 1 0 {x + r} {y} A{r} {r} 0 1 0 {x - r} {y} Z'

def sombra(cy, rx, ry):
    return {'g': 'sombra', 'partes': [['sombra', f'M{CX - rx} {cy} A{rx} {ry} 0 1 0 {CX + rx} {cy} A{rx} {ry} 0 1 0 {CX - rx} {cy} Z']]}

artes = []

# 1 · Marketing conectado ao comercial: a placa de cima flutua sobre a de baixo,
#     ligadas pelo centro por um fio contínuo que pousa num ponto amarelo.
s, cy = 26, 44
base, _ = prisma(-1, -1, -0.62, 2, 2, 0.12, s, cy)
topo, _ = prisma(-1, -1, 0.55, 2, 2, 0.12, s, cy)
b = iso(0, 0, -0.5, s, CX, cy); t = iso(0, 0, 0.55, s, CX, cy)
artes.append([
    sombra(round(iso(0, 0, -0.62, s, CX, cy)[1] + 2, 1), 40, 13),
    # o fio fica parado com a base; a placa de cima flutua e cobre a ponta dele
    {'g': 'base', 'partes': base + [['liga', f'M{b[0]} {b[1]} L{t[0]} {t[1]}'], ['ponto', ponto(b[0], b[1], 2.4)]]},
    {'g': 'sobe', 'partes': topo},
])

# 2 · Processo comercial estruturado: três camadas que se assentam; a de cima
#     leva a borda amarela.
s, cy = 25, 52
camadas = []
for k, z in enumerate([-0.7, -0.22, 0.26]):
    partes, face = prisma(-1, -1, z, 2, 2, 0.14, s, cy)
    if k == 2:  # o amarelo fica só na borda fina da camada de cima
        partes[0][0] += ' borda-amarela'; partes[1][0] += ' borda-amarela borda-amarela--sombra'
    camadas.append({'g': f'camada camada--{k + 1}', 'partes': partes})
artes.append([sombra(round(iso(0, 0, -0.7, s, CX, cy)[1] + 2, 1), 40, 13)] + camadas)

# 3 · Automação da operação: o cubo e um anel fino em volta (a metade de trás
#     atrás do cubo); um ponto de luz amarelo percorre o anel.
s, cy = 22, 58
oc = iso(0, 0, 0.75, s, CX, cy)
rx, ry = 46, 13
tras = f'M{oc[0] - rx} {oc[1]} A{rx} {ry} 0 0 1 {oc[0] + rx} {oc[1]}'
frente = f'M{oc[0] + rx} {oc[1]} A{rx} {ry} 0 0 1 {oc[0] - rx} {oc[1]}'
orbita = f'M{oc[0] + rx} {oc[1]} A{rx} {ry} 0 1 1 {oc[0] - rx} {oc[1]} A{rx} {ry} 0 1 1 {oc[0] + rx} {oc[1]}'
cubo, _ = prisma(-0.75, -0.75, 0, 1.5, 1.5, 1.5, s, cy)
artes.append([
    sombra(round(iso(0, 0, 0, s, CX, cy)[1] + 12, 1), 30, 9),
    {'g': 'anel-tras', 'partes': [['anel anel--tras', tras]]},
    # o ponto atrás do cubo some por trás dele; o da frente só aparece na metade da frente
    {'g': 'satelite satelite--tras', 'partes': [['ponto', ponto(0, 0, 2.6)]], 'caminho': orbita},
    {'g': 'cubo', 'partes': cubo},
    {'g': 'anel-frente', 'partes': [['anel', frente]]},
    {'g': 'satelite satelite--frente', 'partes': [['ponto', ponto(0, 0, 2.6)]], 'caminho': orbita},
])

# 4 · Dados que orientam decisões: três barras que sobem sobre uma base; o topo
#     da mais alta em amarelo.
s, cy = 20, 66
base, _ = prisma(-1.4, -0.85, -0.12, 2.8, 1.7, 0.12, s, cy)
barras = [{'g': 'base', 'partes': base}]
for k, h in enumerate([0.95, 1.65, 2.5]):
    x0 = -1.2 + k * 0.85
    partes, face = prisma(x0, -0.3, 0, 0.6, 0.6, h, s, cy)
    if k == 2:
        partes.append(['face-amarela', poly(face)])
    barras.append({'g': f'barra barra--{k + 1}', 'partes': partes})
artes.append([sombra(round(iso(0, 0, -0.12, s, CX, cy)[1] + 14, 1), 44, 11)] + barras)

# ---- Ideal para (13/12): versões pequenas, no mesmo acabamento, uma por perfil
ideal = []
def plato(s, cy, r=1.25, z0=-0.12):
    partes, _ = prisma(-r, -r, z0, 2 * r, 2 * r, 0.12, s, cy)
    return {'g': 'base', 'partes': partes}

# 1 · operação ativa: o cubo flutua sobre a base, a luz amarela no topo pulsa
s, cy = 22, 56
cubo, _ = prisma(-0.55, -0.55, 0.12, 1.1, 1.1, 1.1, s, cy)
tt = iso(0, 0, 1.22, s, CX, cy)
ideal.append([sombra(round(iso(0, 0, -0.12, s, CX, cy)[1] + 4, 1), 30, 9), plato(s, cy),
              {'g': 'flutua', 'partes': cubo + [['ponto luz', ponto(tt[0], tt[1], 2.4)]]}])

# 2 · aquisição: os cubos caem na base, um de cada vez; o último amarelo
s, cy = 20, 58
g2 = [sombra(round(iso(0, 0, -0.12, s, CX, cy)[1] + 4, 1), 34, 10), plato(s, cy, 1.3)]
for k, x0 in enumerate([-1.15, -0.32, 0.51]):
    partes, face = prisma(x0, -0.31, 0, 0.62, 0.62, 0.62, s, cy)
    if k == 2:
        partes.append(['face-amarela', poly(face)])
    g2.append({'g': f'cai cai--{k + 1}', 'partes': partes})
ideal.append(g2)

# 3 · equipe dedicada: três colunas lado a lado sobem em onda; a do meio amarela
s, cy = 20, 62
g3 = [sombra(round(iso(0, 0, -0.12, s, CX, cy)[1] + 4, 1), 34, 10), plato(s, cy, 1.3)]
for k, x0 in enumerate([-1.05, -0.3, 0.45]):
    partes, face = prisma(x0, -0.3, 0, 0.6, 0.6, 1.4, s, cy)
    if k == 1:
        partes.append(['face-amarela', poly(face)])
    g3.append({'g': f'onda onda--{k + 1}', 'partes': partes})
ideal.append(g3)

# 4 · jornada do lead: três degraus; o ponto amarelo pula do primeiro ao último
s, cy = 19, 60
g4 = [sombra(round(iso(0, 0, 0, s, CX, cy)[1] + 6, 1), 38, 10)]
topos = []
for k, (x0, h) in enumerate([(-1.6, 0.3), (-0.5, 0.65), (0.6, 1.0)]):
    partes, _ = prisma(x0, -0.45, 0, 0.9, 0.9, h, s, cy)
    g4.append({'g': f'degrau degrau--{k + 1}', 'partes': partes})
    topos.append(iso(x0 + 0.45, 0, h, s, CX, cy))
(a, b, c) = topos
q = lambda p1, p2: f'Q{(p1[0] + p2[0]) / 2:.2f} {min(p1[1], p2[1]) - 12:.2f} {p2[0]} {p2[1]}'
caminho = f'M{a[0]} {a[1]} {q(a, b)} {q(b, c)}'
g4.append({'g': 'pula', 'partes': [['ponto', ponto(0, 0, 2.6)]], 'caminho': caminho})
ideal.append(g4)

# 5 · decisões com dados: a grade de placas, a amarela sobe e desce (a escolhida)
s, cy = 17, 60
g5 = [sombra(round(iso(0, 0, -0.12, s, CX, cy)[1] + 4, 1), 40, 11), plato(s, cy, 1.5)]
pos = sorted([(i, j) for i in range(3) for j in range(3)], key=lambda t: t[0] + t[1])
for i, j in pos:
    x0, y0 = -1.35 + i * 0.95, -1.35 + j * 0.95
    partes, face = prisma(x0, y0, 0, 0.8, 0.8, 0.14, s, cy)
    if (i, j) == (1, 1):
        partes.append(['face-amarela', poly(face)])
        g5.append({'g': 'escolhe', 'partes': partes})
    else:
        g5.append({'g': 'placa', 'partes': partes})
ideal.append(g5)

saida = os.path.join(os.path.dirname(__file__), '..', 'src', 'data', 'arte-servico-faz.ts')
with open(saida, 'w') as f:
    f.write('/* Artes de "O que o plano faz" da página de serviço (13/12/2026): as\n'
            '   isométricas de arte-start-faz.ts com acabamento refinado, geradas por\n'
            '   scripts/gerar-arte-servico-faz.py (viewBox 0 0 120 100). Não editar à mão. */\n')
    f.write('export interface GrupoArteServico { g: string; partes: [string, string][]; caminho?: string }\n')
    f.write('export const artesServicoFaz: GrupoArteServico[][] = ' + json.dumps(artes, ensure_ascii=False, indent=1) + ';\n')
    f.write('export const artesServicoIdeal: GrupoArteServico[][] = ' + json.dumps(ideal, ensure_ascii=False, indent=1) + ';\n')
print('ok')
