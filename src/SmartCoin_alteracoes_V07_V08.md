# SmartCoin · Alterações da V07 para a V08

**Grupo 23 · Gamificação e Narrativas Interativas (FMAD - Universidade Técnica do Porto)** · 21 de dezembro de 2026

A V08 responde ao feedback da 1.ª fase do GDD. A sintaxe, as variáveis e a arquitetura da V07 mantêm-se: SugarCube 2.37.3, ciclo mensal, centro de dilemas por prioridade e storylets. Só se acrescentaram duas passagens: **D02 Porquê** e **D18 Um mês depois da queda**.

| Feedback da docente | O que mudou na V08 |
|---|---|
| 1. Caso em que o jogador precisa de liquidez | O D02 anuncia um compromisso para o mês seguinte: o portátil de trabalho |
| 3. A insígnia «Investidor paciente» premeia sempre manter | Passa a «Decisão informada», que se ganha pela razão e não pelo botão |
| 4. Explicar a queda ao perfil que procura segurança sem ditar a escolha | O texto do Smarty adapta-se ao perfil; as opções valem todas o mesmo à partida |
| 5. No mês seguinte, recuperar a decisão e mostrar uma despesa | Nova passagem D18, que mostra os dois cenários e traz a despesa |
| 6. Que dificuldade ativa uma dica e quando ela deixa de aparecer | Regras de entrada e de saída em `$dicas` |
| «Calculem os dois cenários a partir das mesmas condições» | `cenariosQueda()` usa a mesma carteira e o mesmo mercado |

---

## 1. Queda nos mercados com caso de liquidez (D02)

**Antes (V07):** o jogador lia a queda e tinha três botões. «Manter» dava +30 XP e a insígnia «Investidor paciente». Manter era sempre a resposta certa e o jogador aprendia a carregar no botão.

**Agora (V08):**
- O D02 chama `registarQueda()`. Esta função aplica o choque (ETF −18%, PPR −6%, cripto −42%) e guarda tudo em `$queda`:
  - a carteira depois da queda;
  - o fundo e a conta à ordem nesse momento;
  - o compromisso do mês seguinte;
  - quanto falta para o pagar.
- **Compromisso:** «o portátil com que trabalhas está a dar as últimas». O valor é `compromissoQueda()`, ou seja, 1,6 × as despesas fixas, entre 600 € e 1500 € (880 € com despesas de 550 €).
  - Quem tem o fundo perto da meta consegue pagá-lo, e para essa pessoa manter é coerente.
  - Quem tem pouco fundo precisa de liquidez, e para essa pessoa vender **só a parte que falta** é coerente.

  A mesma queda tem assim respostas certas diferentes conforme a situação de cada jogador.
- O quadro **«Antes de decidir»** mostra quatro valores: fundo, conta, portátil e o ETF e cripto que se pode vender.
- Há uma opção nova, **«Vender só uma parte»**:
  - se falta dinheiro, o valor proposto é o que falta;
  - se não falta, é metade da carteira;
  - a opção não aparece quando seria igual a vender tudo.
- **Nenhuma opção dá XP.** Todas levam a «D02 Porquê».
- Corrigido um erro antigo: na V07, voltar a abrir o D02 aplicava a queda duas vezes. Agora a queda só se aplica uma vez por mês.

## 2. A razão decide a insígnia (D02 Porquê)

O jogador escolhe a razão que mais pesou:

| Razão | Texto |
|---|---|
| `horizonte` | O fundo e a conta chegam para o portátil: não vou precisar deste dinheiro tão cedo |
| `liquidez` | O fundo e a conta não chegam para o portátil: preciso de parte deste dinheiro |
| `emocao` | Decidi pelo que senti: medo de perder mais, intuição ou o que os outros fizeram |

`razaoQueda()` compara a razão com a situação real e com a decisão tomada.

| Situação | Decisão | Razão | Resultado |
|---|---|---|---|
| Fundo e conta chegam | Manter ou reforçar | horizonte | ✅ Decisão informada: +30 XP (+40 se reforçou) e insígnia |
| Falta dinheiro | Vender só uma parte | liquidez | ✅ Decisão informada: +30 XP e insígnia |
| Falta mais do que tudo o que há para vender | Vender tudo | liquidez | ✅ Decisão informada |
| Qualquer outra combinação | — | — | +5 XP e um feedback que aponta para o quadro |

- A insígnia passa a **🧭 Decisão informada**: «Numa queda, decidiste de acordo com o teu fundo e os teus compromissos.» Continuam a existir 17 conquistas.
- Uma venda por necessidade fica marcada (`necessidade: true`) e **não conta como venda em pânico** na projeção «E daqui a 10 anos?».

## 3. Perfil que procura segurança (GDD 4 e 10.2)

O texto do Smarty depende do perfil:

| Perfil | Texto do Smarty |
|---|---|
| Conservador, ou motivação «segurança» (`philanthropist`) | «Uma queda assusta, e é normal sentires isso…». Explica o que aconteceu e que a recuperação pode levar meses ou anos sem garantias. Termina com a pergunta útil: vais precisar deste dinheiro antes de ele ter tempo de recuperar? |
| Achiever | Uma explicação curta: confirmar o quadro antes de decidir |

Nenhum dos textos diz o que fazer. Já não se diz que «uma perda só é real quando vendes», que empurrava para manter.

Quando o perfil cauteloso mantém com uma decisão informada, o feedback acrescenta: «Se a oscilação te tira o sono, a resposta não é vender numa queda: é rever o perfil e investir menos nos próximos meses.»

## 4. Um mês depois da queda (D18)

A D18 aparece no primeiro mês a seguir à queda, logo depois do Subsídio de Natal na ordem de prioridade.

- **Recupera a decisão:** «Decidiste vender só uma parte, porque precisavas de parte do dinheiro para o portátil».
- **Dois cenários, mesmas condições.** `cenariosQueda()` parte da mesma carteira (`$queda.carteira`) e aplica o mesmo mercado do mês (`$queda.mult`, guardado no «Fim do mês» da queda). Calcula três valores:
  - se tivesses mantido tudo;
  - se tivesses vendido tudo;
  - a tua decisão.

  Se o mercado ainda caiu nesse mês, o texto diz que vender teria valido mais, por agora. Não se esconde o resultado.
- **A despesa chega:** «O portátil avariou de vez». O texto explica o efeito da decisão anterior:
  - quem vendeu uma parte já tem o dinheiro na conta;
  - quem manteve sem fundo tem de juntar o que tem, vender com o mercado em baixa ou usar o cartão.

  As opções de pagamento são: fundo; conta; juntar a conta e o fundo; usar tudo e vender o resto (`pagarVendendo`); fundo mais cartão; cartão. O valor entra em `$esteMes.imprevisto`, por isso conta para o histórico e para o «E se tivesses seguido outra voz?».

## 5. Dicas com regra de entrada e de saída (GDD 6.2)

| Dica | Entra quando (dificuldade observada) | Sai quando |
|---|---|---|
| 🌧️ S04 Mês difícil | 2 meses seguidos abaixo da meta de poupança (`dificuldadePoupanca()`) | Já apareceu 2 vezes (`$dicas.s04`), ou a meta já está nos 10% |
| Smarty na queda (D02) | Há uma queda e o jogador ainda não teve nenhuma decisão informada | Depois da 1.ª decisão informada (`$decisoesInformadas`), passa a «Já passaste por uma queda. Olha para o quadro e decide.» |
| Smarty no imprevisto (D08) | Chega um imprevisto | O jogador já pagou um imprevisto com o fundo (`$dicas.fundoUsado`) |
| 🔒 Convite para os quizzes | O fundo cobre 1 mês e o produto está bloqueado | O produto foi desbloqueado (75% ou mais) |
| 😕 S12 Saudades | Bem-estar abaixo de 35 | O bem-estar volta aos 35 ou mais |
| Smarty no Registar (salário diferente) | O salário do mês é diferente do habitual | É informação, não andaime: aparece sempre que acontece |

## 6. Variáveis novas (StoryInit)

| Variável | Tipo | Valor inicial | Para que serve |
|---|---|---|---|
| `$queda` | objeto ou null | `null` | Última queda: carteira, fundo, conta, compromisso, falta, decisão, razão, informada, vendido, partes, mult, seguido |
| `$decisoesInformadas` | número | 0 | Decisões coerentes numa queda (regra de saída da dica do D02) |
| `$dicas` | objeto | `{ s04: 0, fundoUsado: false }` | Regras de saída das dicas |

**Funções novas no Story JavaScript:**
- `compromissoQueda()`, `registarQueda()`, `decidirQueda(d, valor)`, `razaoQueda(r)`
- `cenariosQueda()`, `pagarVendendo(valor)`, `dificuldadePoupanca()`

## 7. Questionário de teste e materiais

- O questionário (versão do investigador e versão dos participantes) passa a ter a **V08** lá dentro.
- Lê quatro dados novos da app: `jogo_queda_decisao`, `jogo_queda_razao`, `jogo_queda_informada` e `jogo_queda_precisava_liquidez`.
  - Estes dados estão no CSV, no envio para a Google Sheet e no PDF do participante, na linha «Queda nos mercados: decisão e razão».
  - Servem de indicador do comportamento 2.2.
- `Recolha_respostas_Google_Sheets.gs`: quando chegam colunas novas, o script acrescenta-as ao cabeçalho de uma folha que já exista.
- O codebook tem quatro linhas novas.

## 8. Testes feitos

- **Ano completo num ecrã de 360 px**, com quatro estratégias: manter com horizonte, vender uma parte por liquidez, vender tudo por emoção, e manter sem fundo suficiente.
  - Sem erros e sem nada a sair do ecrã.
  - O feedback, a insígnia e a D18 deram o resultado esperado em cada caso.
- **S04 com poupança de 5% durante 8 meses:** apareceu nos meses 3 e 4 e depois deixou de aparecer.
- **Questionário:** perguntas abertas, recomeçar e iPhone (ecrã inteiro, envio). O envio leva 65 campos, incluindo os quatro da queda, e o PDF mostra a decisão.
