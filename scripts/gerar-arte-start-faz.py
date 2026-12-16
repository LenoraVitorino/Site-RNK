# Gera as quatro artes isométricas de "O que o Start faz" (viewBox 0 0 120 100)
# e escreve src/data/arte-start-faz.ts na worktree. Cada arte é uma lista de
# grupos {g, partes: [[classe, d]]}; o grupo leva a classe da animação.
import json, math, sys

C30 = math.cos(math.radians(30))
CX, CY = 60, 50

def iso(x, y, z, s, cx=CX, cy=CY):
    return (round(cx + (x - y) * C30 * s, 2), round(cy + (x + y) * 0.5 * s - z * s, 2))

def poly(pts):
    return 'M' + ' L'.join(f'{x} {y}' for x, y in pts) + ' Z'

def losango(x, y, r):
    return f'M{x} {y - r} L{x + r} {y} L{x} {y + r} L{x - r} {y} Z'

def prisma(x0, y0, z0, dx, dy, dz, s, cy=CY):
    P = lambda x, y, z: iso(x, y, z, s, CX, cy)
    x1, y1, z1 = x0 + dx, y0 + dy, z0 + dz
    topo = [P(x0, y0, z1), P(x1, y0, z1), P(x1, y1, z1), P(x0, y1, z1)]
    esq = [P(x0, y1, z0), P(x1, y1, z0), P(x1, y1, z1), P(x0, y1, z1)]
    dir_ = [P(x1, y0, z0), P(x1, y1, z0), P(x1, y1, z1), P(x1, y0, z1)]
    return [['f-esq', poly(esq)], ['f-dir', poly(dir_)], ['f-topo', poly(topo)]]

def sombra(cy, rx, ry):
    return {'g': 'sombra', 'partes': [['sombra', f'M{CX - rx} {cy} A{rx} {ry} 0 1 0 {CX + rx} {cy} A{rx} {ry} 0 1 0 {CX - rx} {cy} Z']]}

artes = []

# 1 · Marketing conectado ao comercial: a placa de cima (marketing) flutua sobre a de baixo
#     (comercial); um fio tracejado liga as duas pelo centro, o losango no meio do fio.
s, cy = 26, 44
b = iso(0, 0, -0.5, s, CX, cy); t = iso(0, 0, 0.55, s, CX, cy); m = iso(0, 0, 0.02, s, CX, cy)
artes.append([
    sombra(round(iso(0, 0, -0.62, s, CX, cy)[1] + 2, 1), 40, 13),
    {'g': 'base', 'partes': prisma(-1, -1, -0.62, 2, 2, 0.12, s, cy)},
    {'g': 'sobe', 'partes': prisma(-1, -1, 0.55, 2, 2, 0.12, s, cy)},
    # o fio e o losango por cima das placas, para o losango não sumir atrás da de cima
    {'g': 'fio', 'partes': [['fio', f'M{b[0]} {b[1]} L{t[0]} {t[1]}'], ['acento', losango(m[0], m[1], 4)]]},
])

# 2 · Processo comercial estruturado: três camadas que se assentam uma sobre a outra.
s, cy = 25, 52
camadas = []
for k, z in enumerate([-0.7, -0.22, 0.26]):
    camadas.append({'g': f'camada camada--{k + 1}', 'partes': prisma(-1, -1, z, 2, 2, 0.14, s, cy)})
tt = iso(0, 0, 0.4, s, CX, cy)
camadas[-1]['partes'].append(['acento', losango(tt[0], tt[1], 4)])
artes.append([sombra(round(iso(0, 0, -0.7, s, CX, cy)[1] + 2, 1), 40, 13)] + camadas)

# 3 · Automação da operação: um cubo e a órbita em volta; o losango percorre a órbita.
s, cy = 22, 58
oc = iso(0, 0, 0.75, s, CX, cy)
rx, ry = 46, 13
tras = f'M{oc[0] - rx} {oc[1]} A{rx} {ry} 0 0 1 {oc[0] + rx} {oc[1]}'
frente = f'M{oc[0] + rx} {oc[1]} A{rx} {ry} 0 0 1 {oc[0] - rx} {oc[1]}'
orbita = f'M{oc[0] + rx} {oc[1]} A{rx} {ry} 0 1 1 {oc[0] - rx} {oc[1]} A{rx} {ry} 0 1 1 {oc[0] + rx} {oc[1]}'
artes.append([
    sombra(round(iso(0, 0, 0, s, CX, cy)[1] + 12, 1), 30, 9),
    {'g': 'orbita-tras', 'partes': [['orbita', tras]]},
    {'g': 'cubo', 'partes': prisma(-0.75, -0.75, 0, 1.5, 1.5, 1.5, s, cy)},
    {'g': 'orbita-frente', 'partes': [['orbita', frente]]},
    {'g': 'satelite', 'partes': [['acento', losango(0, 0, 4)]], 'caminho': orbita},
])

# 4 · Dados que orientam decisões: três barras em volume que sobem sobre uma base; a mais alta leva o losango.
s, cy = 20, 66
barras = [{'g': 'base', 'partes': prisma(-1.4, -0.85, -0.12, 2.8, 1.7, 0.12, s, cy)}]
for k, h in enumerate([0.95, 1.65, 2.5]):
    x0 = -1.2 + k * 0.85
    barras.append({'g': f'barra barra--{k + 1}', 'partes': prisma(x0, -0.3, 0, 0.6, 0.6, h, s, cy)})
tt = iso(-1.2 + 2 * 0.85 + 0.3, 0, 2.5, s, CX, cy)
barras[-1]['partes'].append(['acento', losango(tt[0], tt[1], 3.6)])
artes.append([sombra(round(iso(0, 0, -0.12, s, CX, cy)[1] + 14, 1), 44, 11)] + barras)

saida = sys.argv[1]
with open(saida, 'w') as f:
    f.write('/* Artes isométricas de "O que o Start faz" (29/11/2026), geradas por scripts/gerar-arte-start-faz.py\n'
            '   (viewBox 0 0 120 100). Cada arte é uma lista de grupos; o\n'
            '   grupo leva a classe que o anima em plano-faz-grade.css. Não editar à mão. */\n')
    f.write('export interface GrupoArte { g: string; partes: [string, string][]; caminho?: string }\n')
    f.write('export const artesStartFaz: GrupoArte[][] = ' + json.dumps(artes, ensure_ascii=False, indent=1) + ';\n')
print('ok')
