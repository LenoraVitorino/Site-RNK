# Glifos da Renke

Criados em 13/12/2026 para o "Ideal para clínicas que" do Revena Start. A
dobra foi reprovada, mas a Lenora pediu para guardar os ícones ("ficou bem
massa").

Cada glifo é uma grade 2×2 com as formas do símbolo: quarto de círculo,
círculo e quadrado arredondado. Uma casa só fica amarela; o amarelo segue
como detalhe.

| Arquivo | Formas |
|---|---|
| glifo-1-flor | quatro quartos de círculo virados para fora (um círculo partido) |
| glifo-2-encaixe | dois quadrados e dois quartos encaixados |
| glifo-3-pontos | quatro círculos |
| glifo-4-estrela | quatro quartos virados para dentro |
| glifo-5-xadrez | quadrados e círculos alternados |

- `-claro`: grafite e amarelo, para fundo papel.
- `-escuro`: papel e amarelo, para fundo preto.

No site: `src/components/ui/GlifoRenke.astro` (`indice` de 0 a 4, `tom`
claro ou escuro). Na página do Start, a casa amarela gira 90° devagar de
tempos em tempos (regras `.gl__c` em `src/styles/plano-servico.css`).
