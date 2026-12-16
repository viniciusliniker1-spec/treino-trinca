Fit Building (app instalável, antes chamado Treino Trinca)

Perfis por pessoa (com PIN opcional), montador de treino, biblioteca com 528 exercícios
(imagens, músculos acionados, vídeos no YouTube), plano para iniciantes de 6 meses e dieta
(diário por refeição, metas de calorias e macros pelo objetivo, dietas montadas, água e peso).

Publique esta pasta em qualquer hospedagem com HTTPS (GitHub Pages, Netlify, Vercel) e instale pelo navegador do celular.

Registro de treino por série: carga e repetições de cada série (com sugestão da última vez), recordes (maior carga e 1RM estimado), histórico por exercício com gráfico e resumo ao concluir. Fica em `D.log[].ex` (`[{x, s:[[kg, reps]]}]`) e entra no backup.

Bi-set de verdade: `bs: 1` num exercício do treino liga ele ao próximo (editor com chave "Bi-set com o próximo"). Na sessão o grupo vira um cartão com séries alternadas por rodada (A1, B1, A2, B2) e o descanso só começa depois do último exercício da rodada. Cardio (esteira, bicicleta ergométrica, elíptico) em `D.cardio` com kcal estimada por MET (2024 Compendium) × peso × horas.

Compartilhar: card do treino (1080×1920) e card de conquista desenhados em canvas no próprio aparelho (sem servidor), enviados pela folha de compartilhamento do sistema (`navigator.share` com arquivo) ou, onde não houver, por prévia + download; botões no resumo do treino, em Últimos treinos e nas conquistas.

Constância e evolução: sequência semanal (semanas de segunda a domingo com treinos em pelo menos P.days dias), tela Evolução (calendário do mês com treino, cardio e dieta; gráficos de peso, medidas, treinos e volume por semana; conquistas em `D.ach`). Medidas do Shape (cintura, braço, peito, abdômen, quadril, coxa) podem ser salvas sem fotos e são copiadas para `D.meas`, que entra no backup (as fotos não).

Os dados ficam no aparelho (localStorage e IndexedDB). Para trocar de celular, use Perfil > Exportar backup.

Biblioteca: gerada por `python3 tools/build_library.py exercises.json`, a partir do
Free Exercise DB (github.com/yuhonas/free-exercise-db, domínio público). Nomes em
português em tools/nomes_pt.txt e passo a passo em português em tools/como_executar_pt.json.

Dieta: alimentos da TACO (Tabela Brasileira de Composição de Alimentos, 4ª ed., NEPA/UNICAMP, 2011;
reprodução permitida citando a fonte), gerados por `python3 tools/build_alimentos.py taco4.json`
a partir do JSON de github.com/IgorFZ/taco-br, mais 254 preparos caseiros (crepioca, ovos mexidos,
tapioca, cuscuz, pratos feitos, sopas etc.) calculados pela receita com os valores da TACO
(`tools/preparos_spec.py`; o leite fluido, sem valores na TACO, é estimado pelo leite em pó). Funciona offline. Produtos de mercado e código de
barras vêm da API aberta do Open Food Facts (precisa de internet). Os dados da dieta ficam em
`tt2:n:<perfil>` no localStorage e entram no backup.
