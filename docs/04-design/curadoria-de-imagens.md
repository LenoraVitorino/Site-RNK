# Curadoria de imagens: o método

03/11/2026. Pedido da Lenora: antes de falar em prompt, flow ou geração,
montar a **estrutura de curadoria** das imagens do site: que tipo de imagem
entra, de onde vem, o que seguir e como aprovar. A Renke é o primeiro teste.
Se funcionar, o mesmo mecanismo vai para o Hub, a Marvee e outros clientes.

O desafio, nas palavras dela: humanizar o site mostrando **o que se faz** e
**para quem**, sem cara de clínica, sem cara de agência e sem cara de IA.

**Direção que ela fechou no mesmo dia:** a pegada é **conceitual**. Pouco
rosto, nenhuma pose. Gente de costas, por cima do ombro, desfocada, em
movimento, mostrando o que está fazendo (a tela, a call, a reunião). A base é
o **espaço real da Renke**, com ângulos e efeito de foto. Doutores e estética
de clínica ficam em segundo plano: lembram demais site de clínica.

Este documento tem duas partes:

- **Parte 1, o método:** vale para qualquer cliente.
- **Parte 2, a Renke:** o método preenchido para este site.

---

# Parte 1 · O método

## 1. As quatro famílias de imagem

Toda imagem do site pertence a uma família, e cada família tem uma função.
Uma imagem que não sabe dizer a que família pertence não entra.

| Família | Pergunta que responde | Função no site |
| --- | --- | --- |
| **A · O trabalho** | O que vocês fazem? | Mostrar o processo feito por gente: telas, calls, reuniões |
| **B · O cliente** | Para quem é? | O público se reconhecer, como dono do negócio |
| **C · O lugar** | Que nível é esse? | Dar atmosfera e padrão: luz, material, espaço |
| **D · A prova** | Funciona? | Clientes reais, com nome e autorização |

O peso de cada família muda por cliente (na Renke, A domina). Por dobra, **uma
família por vez**: a mistura acontece no scroll, não dentro do mesmo quadro.

## 2. A régua dos três lados

Para cada cliente, preencher a tabela com os sinais do "lado errado". É a
parte mais importante do método: a curadoria funciona mais por exclusão do
que por inspiração.

| Cara de [setor do cliente] | Cara de agência | Cara de [cliente] |
| --- | --- | --- |
| O que faz o site parecer que vende o serviço do cliente final | O que faz parecer marketing barulhento | O que buscamos |

Uma imagem só passa se não tiver **nenhum** sinal das duas primeiras colunas.

## 3. Os sinais de "cara de IA" e de "banco de imagem"

Valem para qualquer cliente, gerada, de banco ou fotografada. Os dois
problemas têm a mesma raiz: **a pessoa sabe que está sendo fotografada**.

- olhar para a câmera, sorriso de comercial, pose perfeita;
- todo mundo bonito, jovem, arrumado e parecido;
- cena montada para explicar: aperto de mão, dedo apontando para a tela,
  high five, gente rindo em volta do notebook;
- pele lisa demais, sem poro, sem marca;
- simetria perfeita, cenário limpo demais, nada fora do lugar;
- mãos e dedos estranhos, texto ilegível em tela, papel ou placa;
- luz de cinema laranja e azul, contraluz em todo quadro;
- desfoque de fundo de celular, como se a pessoa estivesse recortada;
- tudo nítido e "perfeito": sem grão, sem movimento, sem imperfeição.

O antídoto é o **flagrante**: a imagem parece tirada no meio do trabalho, por
alguém que estava ali.

## 4. A ficha de direção

Cada cliente tem uma ficha com os mesmos campos. Ela é a ponte entre a
curadoria e o prompt: o que está aqui vira texto de prompt ou briefing de
ensaio depois.

| Campo | O que definir |
| --- | --- |
| Linguagem | Retrato, documental ou conceitual |
| Luz | Fonte, direção, hora do dia, contraste |
| Cor | Paleta da imagem e o que é proibido |
| Enquadramento | Distância, ângulo, quanto vazio sobra |
| Lente e foco | Distância focal aproximada, onde fica o foco |
| Efeito | Movimento, reflexo, grão, sobreposição |
| Pessoas | Se o rosto aparece, figurino, gesto |
| Cenário | Onde acontece, o que pode e o que não pode aparecer |
| Ação | O que está acontecendo (sempre um verbo) |
| Cor de marca | Se e onde aparece |
| Tratamento no site | Como a imagem entra no código (filtro, véu, proporção) |

## 5. As fontes, em ordem de preferência

1. **Foto real produzida:** ensaio no espaço do cliente, com a equipe e,
   quando houver autorização, com clientes.
2. **Foto real existente, tratada:** o que já existe, recortado e corrigido
   para a ficha.
3. **Variação por IA a partir das fotos reais:** as fotos da equipe e do
   espaço entram como referência numa ferramenta de edição (Nano Banana) e
   viram ângulos e cenas novas, depois ampliadas (Magnific). Fica fiel ao
   cliente sem depender de um ensaio. O fluxo está na seção 17.
4. **Banco editorial licenciado:** só para C, e só o que passar no item 3.
5. **Imagem gerada do zero:** para C e para as pessoas genéricas da
   família B (o doutor empreendedor, a recepção da clínica), sempre sem
   nome e sem rosto de frente.

Uma regra de honestidade, para qualquer fonte: **nenhuma imagem pode fingir
ser quem não é**. Se é gerada, montada ou de banco, não leva nome,
depoimento, especialidade nem cidade ao lado. Pessoa real só entra numa
imagem gerada se for da equipe e tiver autorizado; cliente, nunca.

## 6. O processo, em seis etapas

1. **Mapa de slots.** Onde entra imagem, com família, proporção, função e o
   que está em volta (texto, cartão, fundo). Na Renke já existe parte disso
   em [inventario-de-midia.md](inventario-de-midia.md).
2. **Painel de referência.** De 15 a 30 referências por família (Pinterest,
   Cosmos, Are.na, revistas, sites de referência), classificadas como na
   [curadoria do Pinterest](curadoria-pinterest.md): A = é isso, B = serve com
   ajuste, C = evitar. As C são tão úteis quanto as A, porque alimentam a
   régua.
3. **Ficha de direção.** Preenchida a partir do que as referências A têm em
   comum, não do gosto de quem escreve.
4. **Filtro.** Cada imagem candidata passa pelo checklist abaixo. Um "não"
   reprova.
5. **Produção.** A ficha vira briefing de ensaio ou estrutura de prompt
   (seção 8). Gerar em lote, sempre mais do que o necessário.
6. **Aprovação e registro.** As aprovadas entram num banco com: arquivo,
   família, slot, fonte, licença ou autorização, data e quem aprovou.

## 7. O checklist do filtro

1. Sei dizer a que família ela pertence?
2. Ela não tem nenhum sinal das colunas "lado errado" da régua?
3. Ela não tem nenhum sinal de "cara de IA" ou de "banco de imagem"?
4. Parece flagrante, e não pose? Ninguém sabe que está sendo fotografado?
5. Ela segue a ficha (linguagem, luz, cor, enquadramento, efeito)?
6. A cor de marca, se aparece, é só um detalhe?
7. Sobra espaço para o texto da dobra, com leitura?
8. Ela funciona no recorte do celular (centro seguro)?
9. Ela conversa com as outras imagens do site (parecem do mesmo ensaio)?
10. A fonte e a licença estão registradas?

## 8. A estrutura de prompt (para a etapa seguinte)

Não é o prompt pronto, é a ordem em que a ficha vira texto. Cada bloco vem de
um campo da ficha:

```
[família e função] · [imagem-base: foto real do espaço, se houver]
· [ação: um verbo] · [pessoa: de costas, por cima do ombro, recorte]
· [o que se vê: tela, papel, mesa] · [luz] · [câmera: lente, ângulo, foco]
· [efeito: movimento, reflexo, grão] · [cor] · [espaço livre para texto]
· [proibições: os sinais da régua e da seção 3]
```

## 9. Como replicar em outro cliente

| Fica igual (o método) | Cada cliente preenche |
| --- | --- |
| As quatro famílias | O peso de cada família e os slots do site |
| A estrutura da régua | Os sinais de cada coluna da régua |
| Os sinais de IA e de banco de imagem | A ficha de direção |
| Os campos da ficha | O painel de referências e as fotos do espaço real |
| As seis etapas e o checklist | O banco de aprovadas |
| A estrutura de prompt | Os prompts em si |

---

# Parte 2 · A Renke

## 10. A régua da Renke

| Cara de clínica (evitar) | Cara de agência (evitar) | Cara de Renke (buscar) |
| --- | --- | --- |
| Procedimento, seringa, laser, maca, luva | Post-it colorido, quadro cheio de setas | O processo acontecendo: tela, call, reunião, planejamento |
| Paciente, rosto retocado, pele em close | Equipe pulando, high five, braços cruzados | Gente de costas, por cima do ombro, desfocada, em movimento |
| Antes e depois, sorriso de dentes | Notebook com gráfico subindo, foguete, megafone | O que está na tela se lê (CRM, conversa, agenda), com dados borrados |
| Branco e verde-água, luz de hospital | Neon, cor viva, 3D brilhante, mockup flutuando | Preto, grafite, madeira, vidro, luz baixa; amarelo pequeno |
| Doutor em destaque em toda dobra | Pose de "time de startup" para a câmera | Ninguém posando: flagrante do trabalho |
| Consultório, jaleco em atendimento | Escritório "criativo" colorido | O espaço real da Renke, em recorte e com efeito |

### O "para quem" sem cara de clínica

Duas regras aprovadas pela Lenora em 03/11/2026:

1. **O médico aparece como empresário, nunca atendendo.** Ele decide,
   revisa, está em reunião. Nunca de jaleco em atendimento, nunca com
   paciente: isso remete a clínica, a estética, a cirurgia e a "médico em
   geral", e o site passa a parecer que vende o serviço de saúde.
2. **A variedade de áreas vem da variedade de pessoas e de espaços, não de
   instrumentos.** Idade, gênero, etnia, estilo e lugares diferentes dizem
   "várias especialidades". O nome da especialidade fica no texto, nunca
   num objeto (estetoscópio, cadeira de dentista, laser).
3. **O cliente aparece operando o negócio** (05/11). O "para quem" é o
   dono de clínica como **empreendedor**: configurando o sistema, olhando o
   CRM, acompanhando os números com a gestora. E a **equipe da clínica**
   fazendo o processo rodar: a recepcionista movendo o lead no CRM,
   respondendo o WhatsApp, confirmando a agenda. É o mesmo processo da
   Renke, visto do lado de quem contrata.

Como isso conversa com a linguagem conceitual (seção 11):

- O doutor **não é o protagonista das imagens**. Ele aparece pouco e sempre
  na posição de dono: do outro lado da call, pequeno e desfocado na tela,
  revisando o relatório do mês, na reunião mensal vista pelo vidro.
- O "para quem" se diz também pelo **texto** e pelo que está na tela (uma
  agenda de clínica, uma conversa com paciente no WhatsApp, um relatório).
- O jaleco só entra como signo discreto, fora do ato clínico (pendurado na
  cadeira). Sem consultório e sem procedimento.
- **A recepção não pode virar "site de clínica".** O recorte é fechado no
  trabalho: o balcão, a tela, as mãos, o celular, a recepcionista de perfil
  ou de costas. Nada de sala de espera com paciente, logo de clínica,
  uniforme de saúde ou equipamento.
- Como são pessoas genéricas (não clientes reais), seguem as regras da
  seção 5: sem nome, sem depoimento, sem especialidade ao lado, e de
  perfil, de costas ou desfocadas.

## 11. A linguagem: conceitual e sem pose

É o centro da direção. Os recursos, do mais simples ao mais elaborado:

| Recurso | Como é | Bom para |
| --- | --- | --- |
| **Por cima do ombro** | Nuca e ombro desfocados no primeiro plano, a tela em foco | CRM, atendimento, campanha |
| **De costas** | A pessoa inteira de costas, olhando para a tela, a parede, a sala | Escala, operação |
| **Recorte de mãos** | Mãos no teclado, no celular, num papel, sem rosto | Detalhe, transição |
| **Movimento** | Exposição longa: quem anda vira rastro, quem está sentado fica nítido | Reunião, operação, ritmo |
| **Através do vidro** | A reunião vista de fora da sala de vidro, com reflexo por cima | Reunião mensal, bastidor |
| **Reflexo** | A cena refletida na mesa preta ou no monitor desligado | Atmosfera, abertura de dobra |
| **Foco curto** | Só um ponto nítido (uma tela, um copo de café, uma mão), o resto vira mancha | Fundo de texto |
| **Silhueta** | Pessoa escura contra a tela acesa ou a janela | Call, fim de tarde |
| **Sobreposição** | Duas exposições: a pessoa e a tela que ela vê, transparentes uma sobre a outra | Conceito, "o processo por trás" |

O rosto pode aparecer, mas **sem olhar para a câmera**, de perfil, pequeno
ou fora de foco. Nada de pose.

## 12. O espaço real como base

As fotos da sede (`src/assets/sede`) mostram o que dá para usar:

| Lugar | O que tem | Como usar |
| --- | --- | --- |
| Operação | Baias de madeira, monitores, gente de headset, trilho de luz | Por cima do ombro, de costas, movimento de quem passa |
| Sala de vidro | Mesa clara, vidro preto em grade, a operação ao fundo | Reunião vista de fora, reflexo |
| Estúdio | Mesa preta espelhada, parede de luz, flip chart | Gravação da Academy, reflexo |
| Café | Parede de OSB com o R, spots, mesa preta espelhada | Conversa informal, detalhe |
| Sofá e equipe | Áreas de convivência | Bastidor, transição |

**Cuidado com o amarelo do espaço.** A sede é muito amarela (paredes, o R
gigante, a sala de reunião, as cadeiras) e o estúdio tem luz verde-limão.
Pelo padrão do site, o amarelo é detalhe. Então:

- escolher ângulos em que o amarelo fica pequeno, no canto ou fora de foco;
- fechar o recorte (mãos, tela, ombro) em vez de mostrar a sala inteira;
- no tratamento, puxar o amarelo para um tom mais apagado e quente e
  neutralizar o verde do estúdio.

## 13. Ideias de cena

Banco inicial para o painel e o piloto. A família A é a maior de propósito.

**O trabalho (A)**

1. Por cima do ombro: o CRM na tela, um cartão sendo arrastado para
   "Agendado".
2. De costas, de headset, numa call: o doutor pequeno e desfocado na tela.
3. Mãos no celular respondendo um WhatsApp de paciente, a operação desfocada
   atrás.
4. Reunião mensal vista de fora da sala de vidro, com o reflexo da operação
   por cima.
5. Exposição longa na operação: quem passa vira rastro, quem trabalha fica
   nítido.
6. O plano do mês numa tela grande ou na parede, com gente de costas
   apontando e discutindo.
7. Alguém revisando uma campanha: as peças na tela, o rosto fora do quadro.
8. Gravação no estúdio para a Academy: a câmera e o refletor em primeiro
   plano, a pessoa desfocada.
9. Sobreposição: o rosto de perfil e o painel de números que ela está lendo.
10. Fim de tarde: silhueta contra a tela acesa, a sala já vazia.

**O lugar (C)**

11. A mesa preta espelhada refletindo os spots.
12. Detalhe da madeira das baias com um headset pendurado.
13. Um café pela metade ao lado do teclado, foco curto.

**O cliente (B): o negócio da clínica funcionando**

14. A tela de uma call com o doutor pequeno no canto e a pauta aberta.
15. Uma agenda de clínica cheia na tela, vista por cima do ombro.
16. O doutor, de roupa social e de perfil, configurando o sistema no
    notebook do escritório, à noite, com uma luminária.
17. O doutor e a gestora da clínica de pé diante de uma tela com o painel
    do mês, de costas para a câmera.
18. A recepcionista, de perfil, arrastando um lead no CRM; o balcão em
    primeiro plano, desfocado.
19. As mãos da recepcionista no celular, respondendo o WhatsApp de um
    paciente; a tela do computador acesa ao fundo.
20. A recepcionista ao telefone confirmando a agenda do dia seguinte, vista
    através de um vidro.

## 13.1 Painel 1: o escritório

04/11/2026. Sete fotos que a Lenora mandou como ideia "quando for falar de
Renke (escritório)". Guardadas em [curadoria/escritorio/](curadoria/escritorio/)
só como referência interna: são de terceiros, não entram no site.

**O que as sete têm em comum** (é daqui que sai a ficha da seção 14):

- **Fotografadas através do vidro.** Seis das sete. O reflexo passa por cima
  das pessoas como um véu e dá a sensação de olhar sem ser visto. É o
  recurso principal, não um entre nove.
- **Um primeiro plano fora de foco.** Uma pessoa, uma cadeira, um parapeito,
  uma parede. Ele dá profundidade e esconde metade do quadro.
- **Teleobjetiva.** Foco curto e planos comprimidos, como quem fotografa de
  longe, do outro lado da sala (em torno de 85 mm, não 35 mm).
- **Gente em conversa, sem pose.** O rosto aparece, mas de perfil ou de
  três quartos, olhando para o outro ou para a tela. Ninguém olha para a
  câmera. Ou seja: o rosto pode aparecer, desde que não seja o assunto.
- **O trabalho está no quadro.** Uma call no notebook (1), monitores (7),
  notebooks na mesa (4, 5, 6).
- **Luz de janela ou de pendente.** Cortina clara de dia (1), sol de fim de
  tarde (2, 3), luminária quente à noite (5).
- **Cor contida com um acento só.** A cadeira amarela da foto 1 é
  exatamente o amarelo da Renke como deve aparecer: um objeto, pequeno,
  natural. Na 7, o mesmo papel é do laranja.
- **Muitas na vertical.** Quatro das sete. Bom para cartões e para o
  celular; os slots largos pedem a versão horizontal do mesmo ensaio.

**Classificação**

| # | O que é | Nota | Por quê |
| --- | --- | --- | --- |
| 1 | Call na sala de vidro, cortina clara, alguém passando desfocado na frente | A | A síntese de tudo: vidro, primeiro plano, call na tela, cadeira amarela |
| 2 | Conversa vista por trás de uma pessoa, através do vidro | A | De costas, reflexo, luz quente. É a reunião com o cliente |
| 3 | Homem de perfil numa reunião, entre reflexos | A | Perfil sem pose, luz de fim de tarde. Puxar o laranja para o neutro |
| 7 | De costas para dois monitores, parapeito laranja desfocado na frente | A | É o "por cima do ombro" na versão de longe. O laranja vira o amarelo |
| 5 | Reunião à noite, nucas em primeiro plano, luminárias | B | A atmosfera é a certa; conferir se não é gerada (tudo perfeito demais) |
| 6 | Reunião vista pelo vidro, boné, sala clara | B | O enquadramento serve; o figurino e a luz são de startup |
| 4 | Reunião pelo vidro, quadro colorido na parede | B | Composição boa; o quadro colorido e o boné puxam para agência |

**O que muda no método por causa delas**

- **"Através do vidro" passa a ser o recurso principal** da família A. A
  sala de vidro da sede é o cenário pronto para isso.
- **O rosto pode aparecer** de perfil ou de três quartos, em conversa. O
  que segue proibido é a pose e o olhar para a câmera.
- **Nenhuma foto atual tem esse ângulo.** A decisão (05/11) é criá-los por
  IA a partir das fotos reais da equipe e da sede (seção 17). O roteiro de
  ensaio da seção 16 fica como lista de cenas para gerar e, se um dia houver
  ensaio, como pauta dele.

## 14. A ficha de direção da Renke (terceira versão)

A confirmar com o painel de referências da etapa 2.

| Campo | Renke |
| --- | --- |
| Linguagem | Conceitual e documental. Flagrante, nunca retrato posado |
| Luz | A do próprio espaço: trilhos de spot, monitores acesos, janela no fim de tarde. Contraste médio, pretos profundos |
| Cor | Preto, grafite, madeira, vidro. Amarelo apagado e pequeno. Proibido: verde-limão, verde-água, azul hospital |
| Enquadramento | De fora para dentro: através do vidro, com um primeiro plano desfocado (pessoa, cadeira, parapeito) e a cena ao fundo em foco. Assimétrico, com espaço para texto. Vertical e horizontal do mesmo quadro |
| Lente e foco | Teleobjetiva, em torno de 85 mm, de longe. Foco curto: o nítido é a conversa ou a tela, o resto vira mancha |
| Efeito | O reflexo do vidro é o principal. Movimento e sobreposição em poucas. Grão de filme leve em todas |
| Pessoas | Equipe real, em conversa ou trabalhando. De costas, de perfil, de três quartos; o rosto aparece, mas nunca é o assunto. Sem olhar para a câmera, sem pose. Roupa neutra, nada de boné nem estampa |
| Cenário | A sede da Renke. Nunca consultório |
| Ação | Sempre um verbo: atender, arrastar, revisar, planejar, gravar, discutir |
| Cor de marca | O amarelo que já existe no espaço, pequeno e apagado. Nunca colocado na imagem |
| Tratamento no site | `.foto` atual: leve dessaturação, véu escuro onde há texto. Mesmo tratamento em todas, para parecerem do mesmo ensaio |

## 15. Referência de composição: Wellmo

03/11/2026. [HealthTech Website Design — WELLMO](https://dribbble.com/shots/27808235-HealthTech-Website-Design-WELLMO)
(One Week Wonders, Dribbble). A Lenora deixou claro que não é definitiva, mas
a vibe casa muito com a Renke. É a primeira referência A do painel.

**A ideia central: foto no fundo, tela na frente.** A imagem não fica
sozinha. A foto é o palco e, por cima dela, flutuam recortes de interface
(um índice, uma tabela, uma ficha com avatar, pílulas de filtro). É a ponte
entre a curadoria de fotos e as ilustrações de tela que o site já tem
(`src/components/home2/arte/`): a ilustração passa a viver **sobre** a foto.

**O que levar**

- **Composição em duas camadas:** foto em foco curto ao fundo, um ou dois
  recortes de tela na frente, que podem sangrar pela borda.
- **O "vidro" que não é vidro:** o cartão não tem borda marcada nem brilho.
  É a própria foto desfocada e escurecida atrás dele, num tom quente. Lê
  como uma janela fosca. No código: `backdrop-filter: blur()` com um véu
  escuro quente, sem borda clara.
- **Cartão escuro com número grande e fino** ("80%"), com uma linha de
  variação ao lado e barras finas embaixo.
- **Diagramação:** fios finos dividindo a página em quadros, numeração de
  seção "(01)", título centrado com muito vazio, linha de números grandes
  sem caixa ("10K+"), fila de avatares com um botão redondo preto.
- **Tipografia** fina e grande, com a última linha do título em cinza.
- **O amarelo** aparece em pílula, barra de progresso e ponto: pequeno.

**O que traduzir para a Renke**

| Na Wellmo | Na Renke |
| --- | --- |
| Rosto em close, pele, perfil de mulher | Cena conceitual da seção 11: por cima do ombro, de costas, mãos, reunião pelo vidro |
| Recortes de exame (biomarcadores, índice de saúde) | Recortes do processo: ficha do lead, agenda do dia, plano do mês, conversa de WhatsApp |
| Cartão de pessoa com avatar e "Improving" | A ficha do lead ou o responsável pela tarefa, com a foto da equipe |
| Fundo papel claro | Base escura da Renke; o claro só em recorte pequeno dentro da peça |

**O que não levar**

- O amarelo lavando a foto inteira na hero: na Renke o amarelo é detalhe.
- O close de rosto e pele: é exatamente o sinal de "cara de clínica" e de
  estética.
- Os retratos de banco nos avatares (pose, olhar para a câmera).

**Como entra no método:** toda imagem da família A pode ser pensada já como
**palco de um recorte de tela**. Na curadoria, isso pede fotos com uma área
calma e desfocada onde o cartão vai pousar, e o checklist ganha uma pergunta
implícita: "onde o recorte fica, e ele continua legível?".

## 16. O primeiro teste

Proposta para validar o método antes de gerar em escala:

1. **Painel de referências** da linguagem conceitual (os recursos da seção
   11), cerca de 30, com a classificação A/B/C, numa página de laboratório
   para ela ver lado a lado.
2. **Ficha revisada** a partir das que ela marcar como "é isso".
3. **Lote piloto:** de 3 a 4 cenas da seção 13, feitas por composição sobre
   as fotos reais da sede e já com um recorte de tela por cima, no molde da
   Wellmo (seção 15), para 3 slots da home (por exemplo: "Uma operação
   estruturada", Academy e Tools), passando pelo checklist e aplicadas no
   `/laboratorio` nas duas versões do site.
   **Montado em 03/11/2026** em `/laboratorio/imagens`
   (`src/pages/laboratorio/imagens.astro`): quatro cenas sobre as fotos da
   sede (operação por cima do ombro com a ficha do lead, o salão com o
   plano do mês, a reunião pelo vidro, o reflexo do estúdio com "Gravando"),
   tratamento todo em CSS e um botão "Ver original" para comparar. No
   celular a foto fica em cima e o cartão pousa na borda dela. Achado: as
   fotos de 2200 px perdem nitidez quando ampliadas; os ângulos novos (mãos,
   movimento, por cima do ombro de verdade) pedem ensaio.
4. **Retorno e ajuste da régua** com o que ela reprovar. O que der certo vira
   o modelo para a Marvee.

### Roteiro do ensaio na sede (a partir do painel 1)

Meia diária, com luz de janela e depois com a luz da tarde. Fotógrafo com
teleobjetiva (70–200 mm ou 85 mm), sem flash, sem direção de pose: as
pessoas trabalham de verdade e o fotógrafo circula.

1. **Sala de vidro, por fora:** uma call de verdade com cliente, fotografada
   do salão, com alguém da operação passando desfocado na frente (ref. 1).
2. **Sala de vidro, por dentro:** de costas para a câmera, a conversa à
   frente, o reflexo da operação no vidro (ref. 2).
3. **Perfil em reunião:** uma pessoa ouvindo, entre reflexos (ref. 3).
4. **Operação de longe:** de costas para os monitores, com o encosto de uma
   cadeira amarela desfocado na frente (ref. 7).
5. **Fim de tarde:** a reunião mensal com as luzes acesas (ref. 5).
6. **Detalhes para os cartões:** mãos no teclado, o celular com o WhatsApp,
   a tela do CRM, sempre de longe.

Cuidados: telas com dados de verdade borrados na edição; autorização de
imagem de quem aparecer; o amarelo das paredes fora do quadro ou desfocado;
fazer cada cena na vertical e na horizontal.

## 17. O fluxo de produção com IA

05/11/2026. Decisão da Lenora: em vez de esperar um ensaio, pegar as fotos
reais da equipe e da sede e gerar, com IA, as versões e os ângulos que
faltam. Ferramentas: **Nano Banana** (edição e composição a partir de fotos
de referência) e **Magnific** (ampliação e acabamento).

### Por que funciona e onde costuma falhar

- **Funciona** porque a IA não inventa nada do zero: o lugar, a luz e as
  pessoas são da Renke. Isso também resolve o limite do piloto (fotos de
  2200 px que perdem nitidez ao ampliar).
- **Falha** justamente nos pontos da linguagem que escolhemos: reflexo de
  vidro, mãos, texto de tela e rosto. Por isso o fluxo protege cada um.

### As cinco etapas

1. **Montar as referências.** Para cada cena, três imagens:
   - o **cenário**: uma foto real da sede (`src/assets/sede`), no ângulo mais
     próximo do desejado;
   - a **pessoa**: a foto real de quem vai aparecer (`src/assets/equipe`),
     só de quem autorizou;
   - a **linguagem**: uma referência A do painel
     ([curadoria/escritorio/](curadoria/escritorio/)), para luz e
     enquadramento.
2. **Gerar no Nano Banana.** Uma cena por vez, com o prompt da seção abaixo.
   Pedir variações, nunca uma só. Mudar uma coisa por rodada (ângulo, depois
   luz, depois o primeiro plano), em vez de pedir tudo de uma vez.
3. **Filtrar.** O checklist da seção 7, com atenção redobrada a:
   - reflexo que não bate com a sala;
   - mãos e dedos;
   - texto ou interface nas telas (deixar as telas apagadas ou ilegíveis: a
     interface entra depois, no código, como recorte por cima, no molde da
     Wellmo);
   - rosto que "virou outra pessoa" ou ficou liso demais;
   - o amarelo da sede espalhado pelo quadro.
4. **Ampliar no Magnific.** Criatividade **baixa** e fidelidade **alta**: a
   função é ganhar resolução e textura, não reinventar. Criatividade alta
   devolve a cara de IA (pele de plástico, detalhe inventado). Saída de pelo
   menos 3000 px no lado maior.
5. **Acabamento e registro.** O mesmo tratamento em todas (cor apagada, grão
   fino de filme, nada de nitidez extra) para parecerem do mesmo ensaio.
   Registrar no banco: arquivo final, as três referências usadas, o prompt,
   a ferramenta, a data e quem aprovou.

### Regras de uso das pessoas reais

- Só pessoas da equipe, e só com autorização escrita para uso de imagem
  gerada por IA.
- O rosto aparece como no painel: de perfil, de três quartos ou de costas,
  nunca de frente e nunca como assunto. Além de ser a linguagem, é o que
  menos deforma a pessoa.
- **Nunca gerar clientes ou doutores** a partir de fotos reais nem do zero
  para a família D. Doutor, se aparecer, é figura pequena e desfocada numa
  tela de call.

### A estrutura do prompt, aplicada

O texto em inglês costuma render melhor nessas ferramentas. Cada prompt
segue a ordem da seção 8. Exemplo para a cena 1 do roteiro:

```
Use image 1 as the room and image 2 as the person. Documentary photo of a
real office meeting, shot from outside a glass meeting room with a long
telephoto lens (85 mm), shallow depth of field. Inside, the woman from
image 2 sits in profile at a light wooden table, in a video call on a
laptop, talking, not looking at the camera. In the foreground, out of
focus, a colleague walks past. Soft reflections of the open-plan office on
the glass. Natural window light, muted neutral colors, one small yellow
chair as the only accent. Fine film grain. Laptop screen dim and
unreadable. Leave calm empty space on the right. No posing, no smiling at
the camera, no perfect symmetry, no cinematic orange and teal, no plastic
skin.
```

Para as outras cenas, trocar só os blocos de ação, posição da câmera e
primeiro plano, mantendo luz, cor, lente e proibições iguais. Isso é o que
faz as imagens parecerem do mesmo ensaio.

### Primeiro lote sugerido

As seis cenas do roteiro da seção 16, com 4 a 6 variações cada, filtradas
até sobrar uma por cena. Entram no `/laboratorio/imagens` no lugar das
composições do piloto, para ela comparar.

## Decisões em aberto

- **Ensaio × IA: decidido em 05/11.** As imagens saem por IA a partir das
  fotos reais (seção 17). O briefing pedia "fotos reais, sem stock"
  ([diretrizes-visuais.md](diretrizes-visuais.md)); a variação de fotos
  reais da própria equipe e da própria sede respeita a intenção (não é
  stock nem gente inventada), desde que passe no filtro de cara de IA.
- **Autorização** de cada pessoa da equipe cujo rosto ou corpo for usado
  como referência na IA, mesmo que a imagem final a mostre de costas.
