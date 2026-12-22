# SmartCoin · Grupo 23

Aplicação gamificada de literacia financeira, feita em Twine 2 / SugarCube 2.37.3, para a UC Gamificação e Narrativas Interativas (FMAD - Universidade Técnica do Porto).

- **Repositório:** https://github.com/gcastro1984/smartcoin
- **Site:** https://gcastro1984.github.io/smartcoin/
- **Questionário de teste:** https://gcastro1984.github.io/smartcoin/questionario.html
- **Protótipo V08:** https://gcastro1984.github.io/smartcoin/prototipo/SmartCoin_V08.html

## O que está neste repositório

| Pasta / ficheiro | O que é |
|---|---|
| `docs/index.html` | Página inicial do site (GitHub Pages, publicado a partir da pasta `/docs` do ramo `main`) |
| `docs/questionario.html` | Questionário de teste para os participantes, com a app V08 lá dentro. No fim gera um PDF com as respostas |
| `docs/prototipo/SmartCoin_V08.html` | A aplicação, versão 8, para jogar sozinha |
| `src/SmartCoin_V08_Full.twee` | Código-fonte da V08 (importar no Twine) |
| `src/SmartCoin_alteracoes_V06_V07.md` | Alterações da V06 para a V07 |
| `src/SmartCoin_alteracoes_V07_V08.md` | Alterações da V07 para a V08 (feedback da 1.ª fase) |
| `materiais/Recolha_respostas_Google_Sheets.gs` | Script para receber as respostas do questionário numa Google Sheet |
| `materiais/SmartCoin_Playtesting_Codebook.csv` | Codebook das colunas das respostas |

## Receber as respostas numa Google Sheet (opcional)

1. Seguir os passos no início de `materiais/Recolha_respostas_Google_Sheets.gs`.
2. No GitHub, abrir `docs/questionario.html`, carregar no lápis (Edit) e colar o URL que termina em `/exec` na linha `<meta name="sc-endpoint" content="">`, perto do topo. Fazer *Commit changes*.

Sem este URL, cada participante fica só com o PDF e o CSV no seu dispositivo, e tem de os enviar à equipa.

## Nota

A aplicação é educativa e não constitui aconselhamento financeiro.
