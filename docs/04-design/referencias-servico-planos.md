# Páginas dos planos: referências de cara de serviço

Folha de 29/11/2026, a pedido da Lenora: as páginas dos planos parecem
software ("funil, gráfico, painel") e precisam parecer **serviço**. A Renke
vende gente fazendo o comercial da clínica, não uma ferramenta.

Junta, num lugar só, as referências que já existem para esse fim. Elas vêm do
Acervo Lab (pasta "Renke"; abrir com o id em `http://localhost:3000/ref/<id>`),
da curadoria em `docs/04-design/curadoria/` e das regras de imagem em
[curadoria-de-imagens.md](curadoria-de-imagens.md).

---

## 1. A virada: de produto para serviço

| Hoje (cara de software) | Para onde ir (cara de serviço) |
|---|---|
| Hero com telas de CRM, funil e gráfico | Hero com **gente trabalhando**, com no máximo um recorte de tela por cima |
| A tela é a protagonista | A tela é **detalhe** do que a pessoa está fazendo |
| Números do sistema ("18 avaliações") | Números do **resultado e do acompanhamento** (dias, reuniões, quem cuida) |
| Ninguém aparece | O time da Renke aparece: quem faz, quem acompanha, quem a clínica encontra |
| "O que o sistema tem" | "O que a gente faz por você, semana a semana" |

As regras de imagem continuam valendo (curadoria de 03/11):
- nada de banco de imagem nem pose; gente de costas, por cima do ombro, de
  perfil, desfocada, em conversa;
- doutor como **empresário** (decidindo, revisando número, em reunião), nunca
  de jaleco nem com paciente;
- base nas fotos reais da sede e do time, com novos ângulos gerados por IA a
  partir delas;
- amarelo só como detalhe.

---

## 2. Referências por dobra

### Hero

| Ref. | O que levar | O que deixar |
|---|---|---|
| **#777** consultoria, foto escura de ponta a ponta | Foto de quem trabalha ocupando a hero, texto à esquerda por cima do escuro, selo pequeno de vidro no canto ("14 anos…") | O retrato de frente; trocar por um ângulo por cima do ombro |
| **#745** consultoria escura, reunião | Foto de **reunião** como hero: diz "serviço" na hora. Um cartão de vídeo pequeno no canto | O botão lima e a grade de três números em caixas |
| **#758** terapia, foto de sessão + cartão de vidro | Conversa entre duas pessoas e um único cartão translúcido por cima: é o molde exato de "gente + um detalhe de tela" | O fundo bege e a palavra manuscrita |
| **#698** consultoria em tablet (Bailey Hart) | Título centralizado e faixa de fotos de pessoas com cartões de vidro entre elas | A paleta terrosa |
| **#993** hotel no notebook | O site visto **na mão de alguém**: o produto aparece dentro da cena, não solto | O azul ciano |

**Recomendação para a hero do Start:** foto da reunião ou da sala de vidro da
Renke (ângulo por cima do ombro, tela apagada) + **um** cartão de vidro com o
lembrete ou o lead da vez. É a hero atual de cabeça para baixo: hoje a cena
são as telas; passa a ser as pessoas, e a tela vira o detalhe.

### "Ideal para" e "O que o plano faz"

| Ref. | O que levar |
|---|---|
| **#783** quatro colunas com foto P&B e ícone amarelo | Cada tópico com uma foto de situação real em P&B e um acento amarelo pequeno. Já foi a base do `PlanoIdealFotos`; manter a foto P&B, sem o degradê amarelo |
| **#678** consultoria operacional (Opsitive) | Bento que mistura um cartão escuro de texto com uma foto de reunião: o texto explica e a foto prova que tem gente |

### Etapas (como funciona)

| Ref. | O que levar |
|---|---|
| **#678** "A clear approach…" | Etapas com foto de mãos e de equipe ao lado, em vez de tela |
| **#670** e **#583** processo numerado em lista | Etapas como lista editorial de largura inteira (já aprovada no formato em fio); sem número decorativo |

A etapa precisa dizer **quem faz o quê**: "a Renke mapeia", "a sua recepção
recebe o treinamento", "a gente revisa com você".

### Quem está por trás (dobra nova sugerida)

| Ref. | O que levar |
|---|---|
| **#750** estúdio Ricor | Foto do time pequena, encaixada no começo de uma frase grande: "Quem cuida do seu comercial" |
| **#587** mentoria escura | Cartões verticais de pessoas em P&B; servem para apresentar o time do plano (consultor, gestor de tráfego, CS) |
| **#769** depoimentos com retratos | Carrossel de três cartões verticais com o do meio em cor: serve para os depoimentos dos doutores |

Atenção: #587, #767 e #769 são retratos de frente, posados. Levar a
**diagramação**, não o tipo de foto. Para o time da Renke, usar as fotos reais
(`equipe.jpg`, `operacao.jpg`) e os ângulos gerados a partir delas.

### Convite final

| Ref. | O que levar |
|---|---|
| **#767** Advisory | Botão "Fale com um consultor" com os rostinhos do time e a nota ao lado: quem a clínica vai encontrar |
| **#587** "Book your first free meeting" | Convite em cartão com uma pessoa do time, não com uma tela |

---

## 3. O que evitar

- Painel, funil, gráfico de rosca e cartão de KPI como peça principal de dobra.
- Mais de um recorte de tela na mesma cena.
- Retrato posado, sorriso para a câmera, banco de imagem.
- Doutor de jaleco, paciente, consultório: viraria site de clínica.
- Foto decorativa solta flutuando (reprovado em 10/10).

---

## 4. O que está faltando

- **Referências de 25/10 não registradas:** Amigo Tech, Sqala, Sales OS e as
  páginas com foto + cartão de UI por cima. Elas guiaram as dobras com foto do
  Start, mas não estão no repositório nem no acervo. Se a Lenora reenviar,
  entram aqui e no acervo.
- **72 capturas de tela soltas na raiz** de `~/Renke`, sem commit e sem
  índice. Algumas são referências, outras são retornos sobre o site. Precisam
  de triagem.
- **Fotos reais:** a sede só tem duas fotos com gente (`equipe.jpg`,
  `operacao.jpg`). A produção decidida em 05/11 (IA a partir das fotos reais)
  é o que destrava a hero e as etapas.
