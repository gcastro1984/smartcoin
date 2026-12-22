# SmartCoin · Registo de alterações do Twine (V06 → V07)

Data: 16-12-2026
Base: SmartCoin_V06_Full.twee / SmartCoin_V06_Twinery_Full.html
Resultado: SmartCoin_V07_Full.twee e SmartCoin_V07_Twinery_Full.html

## Porquê uma V07

Foi feita uma verificação da V06 contra o GDD (V05 e secções 9 e 10). A V06 cumpre quase todas as secções 9 e 10, mas foi construída a partir da V04 e não da V05. Por isso faltavam as melhorias que ligam o protótipo à Parte A do GDD: os quizzes que desbloqueiam produtos (comportamento 2.1 e KPI do objetivo 2), a projeção "E daqui a 10 anos?" (8.5 e 11.2), os nomes dos níveis (7.1) e o salário habitual. A V07 junta essas melhorias à V06 e corrige dois problemas encontrados no teste da V06.

A organização, a sintaxe e a história da V06 mantêm-se: as 44 passagens, os dilemas D01–D17, as storylets S01–S12, as macros e as variáveis. Nada foi removido nem mudou de nome.

## Alterações

### 1. Salário habitual pedido no questionário, alterável em cada mês

| O quê | Onde |
|---|---|
| Nova variável `$salarioBase` (salário habitual). `$salario` passa a ser o vencimento **deste** mês | StoryInit |
| Campo "O teu salário líquido mensal habitual" no questionário (repete-se no início de cada ano) | Questionário |
| O "Novo mês" propõe sempre o salário habitual (na V06 propunha o valor do mês anterior) | Novo mês |
| Opção "O vencimento deste mês passa a ser o meu salário habitual" | Novo mês, `iniciarMes(_sal, _fix, _fixar)` |
| O Smarty comenta os meses com mais ou menos do que o habitual | Registar |
| Os subsídios de Natal e de férias valem o salário habitual | D04, D05 |
| O aumento (D15) sobe o salário habitual | D15 |
| A saúde financeira e a simulação de crédito usam o salário habitual | `saudeFinanceira()`, `<<simulacaoCredito>>`, Pagamento a crédito |
| O texto de abertura deixa de fixar 1.100 € | Início |

**Justificação.** Autonomia (SDT, 6.1) e comportamento 1.1: planear com o valor real de cada mês. No teste da V06, um salário alterado num mês ficava para todos os seguintes. Em dezembro havia ainda um erro: quem escrevesse o vencimento com o subsídio (ex.: 2200 €) recebia outro subsídio de 2200 € no D04.

### 2. Quizzes de ETF e PPR que desbloqueiam os produtos (comportamento 2.1)

| O quê | Onde |
|---|---|
| Variáveis `$desbloqueado {etf, ppr}`, `$quizzes {etf, ppr}`, `$quiz`; gabarito com as respostas certas e as explicações | StoryInit (`setup.gabarito`) |
| Duas storylets novas com 4 perguntas cada | **Q01 Quiz ETF**, **Q02 Quiz PPR** (tags `storylet quiz`) |
| Correção de qualquer quiz: 10 XP por cada resposta certa nova, desbloqueio com 75% ou mais, explicação dos erros | **Resultado do quiz** (tag `quiz`) |
| Os quizzes aparecem nas Novidades quando o fundo cobre 1 mês (uma vez por mês, até passar) | Dilema do mês |
| `alocar()` só investe nos produtos desbloqueados; sem nenhum, a parte a investir vai para o fundo de emergência | Motor financeiro, Resultados, `repartir()`, excedente das necessidades |
| Nos dilemas, as opções de PPR/ETF só aparecem desbloqueadas; se não, aparece 🔒 com indicação do quiz | D02, D04, D11 |
| Badges novos: 📗 Mestre dos ETF e 📘 Mestre do PPR (17 no total) | StoryInit |

**Justificação.** É o comportamento 2.1 e o único instrumento para medir o KPI do objetivo 2 (taxa de acerto > 75%). Na V06 não havia nenhum quiz e o ETF e o PPR estavam disponíveis desde o primeiro mês, o que contrariava o GDD (5.2: "apenas está desbloqueado o FE"; 7.1: "desbloqueio de produtos" e "badge por produto dominado"). A cripto continua sem quiz, por ser especulação.

### 3. Projeção "E daqui a 10 anos?" no Balanço anual (GDD 8.5 e 11.2)

| O quê | Onde |
|---|---|
| Nova macro `<<projecao>>`: média mensal investida em ETF/PPR no ano projetada a 10 e 30 anos (6% ao ano), comparada com o mesmo dinheiro parado (inflação 2%) | Motor financeiro, Balanço anual |
| Variáveis usadas, sem o jogador as ver: meses com contribuição, total investido e vendas em pânico do ano (lidos de `$historico` e `$vendas`) | — |
| O Smarty explica o efeito dos juros compostos ou o custo das vendas em pânico | `<<projecao>>` |

**Justificação.** O GDD (8.5) escolhe esta como a escolha com efeito a longo prazo, mas a V06 não a mostrava. As contas seguem a tabela do GDD: com 100 € por mês, ≈ 16.400 € a 10 anos e ≈ 100.500 € a 30 anos.

### 4. Nomes dos níveis e mestria no último nível (GDD 5.2 e 7.1)

| O quê | Onde |
|---|---|
| `setup.niveis`: Aprendiz, Poupador, Investidor, Investidor Estratega | StoryInit |
| `nivelDe(xp)`: 250 XP por nível (como na V06); o nível 4 exige também `mestria()`: fundo ≥ 3 meses e os dois quizzes ≥ 75% | Motor financeiro, `atualizar()`, Resultados |
| O cartão de nível mostra o nome e, no nível 3, o que falta para Investidor Estratega | `<<cartaoNivel>>` |
| O título de S08 mostra o nome do nível | S08 Subiste de nível |

**Justificação.** O GDD descreve a progressão "Aprendiz → Investidor Estratega" por literacia, nunca por retorno. Juntar os KPI dos dois objetivos ao último nível faz da mestria o momento em que o utilizador cumpre ambos.

### 5. Destino do excedente das necessidades escolhido uma vez

| O quê | Onde |
|---|---|
| A escolha (fundo, poupança na conta ou investir) fica guardada em `$destinoExcesso` e é reutilizada nos meses seguintes | StoryInit, Resultados |
| No Registar aparece o destino atual com o link "Mudar este destino" | Registar |
| Se a escolha for "investir" e os produtos ainda estiverem bloqueados, o excedente vai para o fundo, e a tabela diz porquê | Resultados |

**Justificação.** No teste da V06, com um salário de 1300 €, a pergunta apareceu em 10 dos 12 meses. Uma pergunta repetida todos os meses deixa de ser lida e passa a ser um clique automático. Na V07, num ano completo, aparece uma vez.

### 6. Documentação

O LEIA-ME ganhou as secções 9) Salário, 10) Quizzes de produto e 11) Níveis de literacia. O StoryData ganhou a cor da tag `quiz` (laranja).

### 7. Questionário de playtesting adaptado à V07

As duas versões do questionário usam agora a V07: a do investigador (artefacto "SmartCoin · Playtesting") e a dos participantes (`SmartCoin_Questionario.html`).

- **PDF com todas as respostas.** Ao carregar em "Concluir", o questionário gera um PDF e descarrega-o. O PDF é gerado no próprio navegador, com o jsPDF embutido no ficheiro, e por isso funciona sem internet. Tem também um botão para o descarregar de novo. O PDF inclui:
  - a sessão e o consentimento;
  - os dados gerais (Q1 a Q6);
  - o resultado no jogo;
  - os 12 itens NES e os 10 itens SUS;
  - Q5 e Q6 antes e depois, com a variação.
- **Pontuações.** Na versão do investigador o PDF junta as pontuações SUS e NES, por subescala. A área do investigador tem um botão "PDF" em cada sessão guardada. Na versão dos participantes o PDF não inclui as pontuações SUS/NES, tal como o ecrã final.
- **Indicadores do jogo (KPI do GDD).** Ao carregar em "Terminei o teste", o questionário lê o estado da app: meses jogados, fundo em meses, quizzes ETF/PPR, nível, XP, conquistas, património, dívida e vendas.
  - KPI 1: fundo de 3 meses.
  - KPI 2: os dois quizzes com 75% ou mais.
  - Estes dados aparecem no PDF, no ecrã final do investigador, na área do investigador (totais de KPI 1 e KPI 2) e em 12 colunas novas do CSV, de `jogo_meses` a `kpi2_quizzes75`. O codebook foi atualizado com estas colunas.
- O rascunho guardado no navegador mudou de chave (`..._draft_v7`), para um questionário a meio feito com a V06 não passar para a V07.

### 8. Telemóvel e envio do PDF (18-12-2026)

- **App no telemóvel.** Em ecrãs estreitos (até 600 px), a app passa a ocupar a largura toda e os campos ficam por baixo do texto de cada pergunta. As tabelas largas (por exemplo, a simulação de crédito) deslizam para o lado dentro da própria tabela, sem alargar a página. Antes, o campo do nome, no ecrã inicial, e as tabelas obrigavam a página a ficar mais larga do que o ecrã. Testado com um ano completo a 360 px de largura, sem nada a sair do ecrã.
- **"Ecrã inteiro" no questionário.** No iPhone não é possível pôr uma página dentro de outra em ecrã inteiro. Por isso, o botão passa a alargar a app a todo o ecrã dentro da própria página, com uma barra "✕ Sair do ecrã inteiro" no topo.
- **PDF no fim do questionário.** O participante descarrega o PDF com as suas respostas, como antes. A ideia de enviar também o PDF para o Google Drive foi testada e retirada a pedido da equipa: a Google Sheet recebe só as respostas.

### 9. Perguntas qualitativas no questionário (18-12-2026)

No fim do questionário, depois de Q5 e Q6, entram as 3 perguntas do documento "GNI · playtesting · 3 perguntas qualitativas", com o mesmo texto:

1. Do que é que gostou mais na aplicação? (obrigatória)
2. O que é que o/a frustrou ou confundiu? (obrigatória)
3. Outros comentários ou sugestões. (opcional)

As respostas aparecem no PDF ("Parte 5 · Comentários sobre a aplicação"), no ecrã final do investigador, no CSV e na Google Sheet, em três colunas novas: `aberta_gostou`, `aberta_frustrou` e `aberta_comentarios`. No CSV, as quebras de linha passam a " / " e o ponto e vírgula passa a vírgula, para não partir as colunas. O codebook tem as três colunas novas. São a parte qualitativa pedida na secção 12.2 do GDD e a fonte da matriz de iteração da 12.3.

## Testes feitos (browser, Playwright)

- Questionário com 1300 €; em março escreveu-se 1800 € e em abril voltou a ser proposto 1300 €.
- Em dezembro escreveu-se 2600 €: o subsídio de Natal (D04) foi de 1300 €, o salário habitual.
- Ecrã do excedente das necessidades: 1 vez num ano inteiro (na V06 foram 10).
- Quizzes de ETF e PPR a 100%: desbloqueio, +40 XP cada e badges.
- Ano completo pela interface até ao Balanço anual, com a projeção, nível Investidor Estratega e 14 de 17 badges, sem erros de JavaScript nem de macros.
- Questionário, nas duas versões e do princípio ao fim:
  - o PDF foi gerado e descarregado: 3 páginas na versão do investigador e 2 na dos participantes;
  - o texto do PDF foi verificado: todas as respostas e os indicadores do jogo estão lá;
  - não houve erros de JavaScript.

## O que fica por fazer

- O dinheiro do excedente posto "na conta" continua a contar como "Proteger" na barra dos quatro destinos.
- Atualizar o GDD:
  - **secção 9:** salário habitual, crédito de 3 a 12 prestações, excedente das necessidades, Q01, Q02, Resultado do quiz e 17 badges;
  - **tabela 9.2:** a nova S12;
  - **secção 7.1:** níveis;
  - **secções 8.5 e 11.2:** projeção;
  - **secção 10.2.**
- Os saves da V06 não têm as variáveis novas. Comecem um jogo novo na V07.
