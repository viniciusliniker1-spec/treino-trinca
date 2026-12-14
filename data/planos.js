/* Catálogo de planos pré-definidos do Fit Building (rascunho para data/planos.js).
   Cada exercício: [id do Free Exercise DB, séries, repetições, descanso em s, nota opcional].
   fonte.tipo: 'original' = números conferidos na fonte citada; 'montado' = montado pelo app com base
   nas diretrizes citadas em PLANO.md (não é programa de autor). O plano Iniciante 6 meses continua em data/plano.js. */
window.PLANOS = [
  /* ---------- 1. Iniciante 6 meses (já existe; só entra no catálogo) ---------- */
  { id: 'ini6', nome: 'Iniciante 6 meses', nivel: 1, objetivo: ['hipertrofia', 'saude'], dias: 3, semana: ['Seg', 'Qua', 'Sex'],
    duracao: '6 meses (o nº de dias muda por mês: 3, 3, 4, 4, 5, 5)', min: 45, fases: 'PLANO',
    fonte: { tipo: 'montado', nome: 'Plano do app (data/plano.js)' },
    resumo: 'Começa em corpo inteiro só com máquinas e evolui um degrau por mês até uma divisão de 5 dias.' },

  /* ---------- 2. Full Body 3x ---------- */
  { id: 'fb3', nome: 'Full Body 3x', nivel: 2, objetivo: ['hipertrofia', 'definicao'], dias: 3, semana: ['Seg', 'Qua', 'Sex'],
    duracao: 'contínuo (reavaliar a cada 8 semanas)', min: 55,
    fonte: { tipo: 'montado', nome: 'ACSM 2026 (≥2x por músculo/semana, ~10 séries/músculo/semana)' },
    resumo: 'Corpo inteiro em todos os treinos. Cada músculo 3x por semana com poucas séries por dia. Bom para quem só tem 3 dias.',
    regras: ['Gire A, B, C em sequência, sem recomeçar na segunda', '1 a 2 repetições sobrando no fim de cada série', 'Dupla progressão'],
    treinos: [
      { nome: 'Full Body A', ex: [['Smith_Machine_Squat', 3, '6–10', 120], ['Dumbbell_Bench_Press', 3, '8–12', 90], ['Wide-Grip_Lat_Pulldown', 3, '8–12', 90], ['Lying_Leg_Curls', 3, '10–12', 60], ['Side_Lateral_Raise', 3, '12–15', 45], ['Triceps_Pushdown_-_Rope_Attachment', 2, '10–15', 45], ['Cable_Crunch', 2, '12–15', 45]] },
      { nome: 'Full Body B', ex: [['Romanian_Deadlift', 3, '8–10', 120], ['Dumbbell_Shoulder_Press', 3, '8–12', 90], ['Seated_Cable_Rows', 3, '8–12', 90], ['Leg_Press', 3, '10–12', 90], ['Incline_Cable_Flye', 2, '12–15', 60], ['Alternate_Incline_Dumbbell_Curl', 2, '10–12', 45], ['Standing_Calf_Raises', 3, '10–15', 45]] },
      { nome: 'Full Body C', ex: [['Hack_Squat', 3, '8–12', 120], ['Incline_Dumbbell_Press', 3, '8–12', 90], ['One-Arm_Dumbbell_Row', 3, '8–12', 75], ['Seated_Leg_Curl', 3, '10–12', 60], ['Leg_Extensions', 2, '12–15', 60], ['Face_Pull', 2, '12–15', 45], ['Hammer_Curls', 2, '10–12', 45], ['Hanging_Leg_Raise', 2, '10–15', 45]] }
    ] },

  /* ---------- 3. Upper/Lower 4x (montado, máquinas e halteres) ---------- */
  { id: 'ul4', nome: 'Upper/Lower 4x', nivel: 2, objetivo: ['hipertrofia', 'definicao'], dias: 4, semana: ['Seg', 'Ter', 'Qui', 'Sex'],
    duracao: 'contínuo (reavaliar a cada 8 semanas)', min: 60,
    fonte: { tipo: 'montado', nome: 'Schoenfeld 2016 (2x/semana) + ACSM 2026' },
    resumo: 'Superior e inferior, cada músculo 2x por semana. A divisão mais recomendada para 4 dias.',
    regras: ['Seg Superior A, Ter Inferior A, Qui Superior B, Sex Inferior B', 'Nunca dois superiores ou dois inferiores seguidos', 'Dupla progressão'],
    treinos: [
      { nome: 'Superior A', ex: [['Incline_Dumbbell_Press', 3, '6–10', 120], ['Wide-Grip_Lat_Pulldown', 3, '8–12', 90], ['Machine_Bench_Press', 2, '8–12', 90], ['Leverage_Iso_Row', 3, '8–12', 90], ['Side_Lateral_Raise', 3, '12–15', 45], ['Triceps_Pushdown_-_Rope_Attachment', 2, '10–15', 60], ['EZ-Bar_Curl', 2, '10–12', 60]] },
      { nome: 'Inferior A', ex: [['Hack_Squat', 3, '6–10', 150], ['Romanian_Deadlift', 3, '8–10', 120], ['Leg_Extensions', 2, '12–15', 60], ['Lying_Leg_Curls', 3, '10–12', 60], ['Standing_Calf_Raises', 3, '10–15', 45], ['Cable_Crunch', 3, '12–15', 45]] },
      { nome: 'Superior B', ex: [['Machine_Shoulder_Military_Press', 3, '8–12', 90], ['One-Arm_Dumbbell_Row', 3, '8–12', 75], ['Dumbbell_Bench_Press', 3, '8–12', 90], ['V-Bar_Pulldown', 3, '10–12', 75], ['Reverse_Machine_Flyes', 2, '12–15', 45], ['Cable_Rope_Overhead_Triceps_Extension', 2, '10–12', 60], ['Hammer_Curls', 2, '10–12', 60]] },
      { nome: 'Inferior B', ex: [['Leg_Press', 3, '10–12', 120], ['Barbell_Hip_Thrust', 3, '8–12', 90], ['Split_Squat_with_Dumbbells', 2, '10 cada perna', 75], ['Seated_Leg_Curl', 3, '10–12', 60], ['Seated_Calf_Raise', 3, '12–15', 45], ['Hanging_Leg_Raise', 3, '10–15', 45]] }
    ] },

  /* ---------- Upper/Lower Loud (montado, baseado em evidência, aparelhos da Loud Fit) ---------- */
  { id: 'ul4-loud', nome: 'Upper/Lower Loud', nivel: 2, objetivo: ['hipertrofia', 'definicao'], dias: 4, semana: ['Seg', 'Ter', 'Qui', 'Sex'],
    duracao: 'ciclos de 6 semanas (5 normais + 1 deload)', min: 60,
    fonte: { tipo: 'montado', nome: 'Superior: treino de superiores do @galdinow_ (séries do vídeo; reps e descansos sugeridos). Inferior: Schoenfeld 2016 e 2019, Pelland 2024, Refalo 2023, Maeo 2021, Kinoshita 2023, ACSM 2026' },
    resumo: 'Superior e inferior, cada músculo 2x por semana, com os aparelhos da Loud Fit Vila Industrial e exercícios que alongam o músculo sob carga. ~60 min.',
    regras: ['Seg Superior A, Ter Inferior A, Qui Superior B, Sex Inferior B', 'Superior (@galdinow_): 2 séries válidas por exercício; falha só na última série do voador, elevação lateral e braços, 1–2 reps na reserva no resto (déficit)', 'Inferior: 1 a 2 repetições sobrando', 'Dupla progressão: bateu o topo da faixa em todas as séries, sobe a carga', 'Semana 6: deload (mesmas cargas, metade das séries)', 'Secando: mantenha as cargas; se a recuperação cair, tire 1 série dos isolados'],
    treinos: [
      { nome: 'Superior A', ex: [['Butterfly', 2, '10–20', 75, 'voador: foco principal do peitoral; falha na última série'], ['Incline_Cable_Flye', 2, '10–20', 75, 'banco inclinado entre duas polias; sem duas polias livres: crucifixo inclinado com halteres'], ['Side_Lateral_Raise', 2, '10–20', 75, 'na máquina de elevação lateral; sem a máquina: halteres ou polia unilateral; falha na última série'], ['Lying_T-Bar_Row', 2, '8–12', 150, 'cavalinho com apoio de peito; sem a máquina: remada curvada ou remada baixa; 1–2 reps na reserva'], ['One_Arm_Lat_Pulldown', 2, '8–12', 150, 'explore o alongamento em cima; 1–2 reps na reserva'], ['Standing_One-Arm_Dumbbell_Curl_Over_Incline_Bench', 2, '10–20', 75, 'Scott unilateral no banco inclinado; falha na última série'], ['Cable_One_Arm_Tricep_Extension', 2, '10–20', 75, 'falha na última série']] },
      { nome: 'Inferior A', ex: [['Hack_Squat', 3, '6–10', 180, 'ocupado? Smith'], ['Romanian_Deadlift', 3, '8–10', 150, 'barra ou halteres'], ['Leg_Extensions', 3, '10–15', 90], ['Seated_Leg_Curl', 3, '10–12', 90, 'sentado cresce mais que deitado'], ['Standing_Calf_Raises', 3, '10–15', 60, '1 s parado embaixo; sem aparelho, no Smith'], ['Cable_Crunch', 3, '10–15', 60]] },
      { nome: 'Superior B', ex: [['Butterfly', 2, '10–20', 75, 'voador: foco principal do peitoral; falha na última série'], ['Incline_Cable_Flye', 2, '10–20', 75, 'banco inclinado entre duas polias; sem duas polias livres: crucifixo inclinado com halteres'], ['Side_Lateral_Raise', 2, '10–20', 75, 'na máquina de elevação lateral; sem a máquina: halteres ou polia unilateral; falha na última série'], ['Lying_T-Bar_Row', 2, '8–12', 150, 'cavalinho com apoio de peito; sem a máquina: remada curvada ou remada baixa; 1–2 reps na reserva'], ['One_Arm_Lat_Pulldown', 2, '8–12', 150, 'explore o alongamento em cima; 1–2 reps na reserva'], ['Standing_One-Arm_Dumbbell_Curl_Over_Incline_Bench', 2, '10–20', 75, 'Scott unilateral no banco inclinado; falha na última série'], ['Cable_One_Arm_Tricep_Extension', 2, '10–20', 75, 'falha na última série']] },
      { nome: 'Inferior B', ex: [['Leg_Press', 3, '8–12', 150], ['Barbell_Hip_Thrust', 3, '8–12', 120, 'barra ou Smith'], ['Split_Squat_with_Dumbbells', 2, '8–12 cada perna', 90, 'búlgaro'], ['Lying_Leg_Curls', 3, '10–12', 90, 'sem mesa flexora: cadeira flexora'], ['Calf_Press_On_The_Leg_Press_Machine', 3, '12–15', 60], ['Hanging_Leg_Raise', 3, '10–15', 60]] }
    ] },
  /* ---------- 4. Upper/Lower do Lucas Lopes: PENDENTE (sem fonte acessível) ---------- */
  { id: 'ul4-ll', nome: 'Upper/Lower Natural (@lucaslopesnutri)', pendente: true, nivel: 2, objetivo: ['hipertrofia'], dias: 4,
    fonte: { tipo: 'original', nome: 'Lucas Lopes (@lucaslopesnutri)', url: 'https://www.instagram.com/lucaslopesnutri/' },
    resumo: 'Só entra no app quando o Vini enviar o post/vídeo/print com os exercícios. Não inventar.' , treinos: [] },

  /* ---------- 5. Generic Bulking Routine (Lyle McDonald) ---------- */
  { id: 'gbr', nome: 'Generic Bulking Routine (Lyle McDonald)', nivel: 2, objetivo: ['hipertrofia', 'forca'], dias: 4, semana: ['Seg', 'Ter', 'Qui', 'Sex'],
    duracao: 'ciclos de 8 semanas (2 sem. submáximas, pesadas, 1 deload)', min: 70,
    fonte: { tipo: 'original', nome: 'Lyle McDonald, Generic Bulking Routine (resumo Legion Athletics)', url: 'https://legionathletics.com/lyle-mcdonald-generic-bulking-routine' },
    resumo: 'Upper/lower clássico com barra: básicos pesados de 6–8 e acessórios de 10–12.',
    regras: ['Seg Inferior A, Ter Superior A, Qui Inferior B, Sex Superior B', 'Faixas de 3–4 séries: decida a última pelo cansaço no dia (regra do autor)', 'Semana 1 com 85% e semana 2 com 95% da carga de RM da faixa; depois pesado, parando 1–2 reps antes da falha', 'Bateu o topo da faixa: +2,5 a 5 kg', 'Deload no fim do ciclo'],
    treinos: [
      { nome: 'Inferior A', ex: [['Barbell_Squat', 3, '6–8', 180, '3–4 séries'], ['Romanian_Deadlift', 3, '6–8', 180, '3–4 séries'], ['Leg_Press', 2, '10–12', 120, '2–3 séries'], ['Lying_Leg_Curls', 2, '10–12', 90, '2–3 séries'], ['Standing_Calf_Raises', 3, '6–8', 90, '3–4 séries'], ['Seated_Calf_Raise', 2, '10–12', 90, '2–3 séries']] },
      { nome: 'Superior A', ex: [['Barbell_Bench_Press_-_Medium_Grip', 3, '6–8', 180, '3–4 séries'], ['Bent_Over_Barbell_Row', 3, '6–8', 180, '3–4 séries'], ['Dumbbell_Shoulder_Press', 2, '10–12', 120, '2–3 séries; fonte diz só "shoulder press"'], ['Wide-Grip_Lat_Pulldown', 2, '10–12', 120, '2–3 séries'], ['Triceps_Pushdown', 1, '12–15', 90, '1–2 séries'], ['Barbell_Curl', 1, '12–15', 90, '1–2 séries']] },
      { nome: 'Inferior B', ex: [['Front_Barbell_Squat', 3, '6–8', 180, '3–4 séries'], ['Romanian_Deadlift', 3, '6–8', 180, '3–4 séries'], ['Hack_Squat', 2, '10–12', 120, '2–3 séries'], ['Lying_Leg_Curls', 2, '10–12', 90, '2–3 séries'], ['Standing_Calf_Raises', 3, '6–8', 90, '3–4 séries'], ['Seated_Calf_Raise', 2, '10–12', 90, '2–3 séries']] },
      { nome: 'Superior B', ex: [['Barbell_Incline_Bench_Press_-_Medium_Grip', 3, '6–8', 180, '3–4 séries'], ['One-Arm_Dumbbell_Row', 3, '6–8', 180, '3–4 séries'], ['Dumbbell_Bench_Press', 2, '10–12', 120, '2–3 séries'], ['Chin-Up', 2, '10–12', 120, '2–3 séries'], ['Standing_Dumbbell_Triceps_Extension', 1, '12–15', 90, '1–2 séries'], ['Dumbbell_Alternate_Bicep_Curl', 1, '12–15', 90, '1–2 séries']] }
    ] },

  /* ---------- 6. PHUL ---------- */
  { id: 'phul', nome: 'PHUL (Power Hypertrophy Upper Lower)', nivel: 2, objetivo: ['hipertrofia', 'forca'], dias: 4, semana: ['Seg', 'Ter', 'Qui', 'Sex'],
    duracao: 'contínuo', min: 75,
    fonte: { tipo: 'original', nome: 'PHUL Workout, Muscle & Strength (Brandon Campbell)', url: 'https://www.muscleandstrength.com/workouts/phul-workout' },
    resumo: 'Dois dias de força (3–5 reps) e dois de hipertrofia (8–12) por semana.',
    regras: ['Seg Superior Força, Ter Inferior Força, Qui Superior Hipertrofia, Sex Inferior Hipertrofia', 'Faixas de séries como na fonte (3–4, 2–3)', 'Descansos são padrão do app: a página da fonte não fixa descanso'],
    treinos: [
      { nome: 'Superior Força', ex: [['Barbell_Bench_Press_-_Medium_Grip', 3, '3–5', 180, '3–4 séries'], ['Incline_Dumbbell_Press', 3, '6–10', 120, '3–4 séries'], ['Bent_Over_Barbell_Row', 3, '3–5', 180, '3–4 séries'], ['Wide-Grip_Lat_Pulldown', 3, '6–10', 120, '3–4 séries'], ['Standing_Military_Press', 2, '5–8', 120, '2–3 séries'], ['Barbell_Curl', 2, '6–10', 90, '2–3 séries'], ['EZ-Bar_Skullcrusher', 2, '6–10', 90, '2–3 séries']] },
      { nome: 'Inferior Força', ex: [['Barbell_Squat', 3, '3–5', 180, '3–4 séries'], ['Barbell_Deadlift', 3, '3–5', 180, '3–4 séries'], ['Leg_Press', 3, '10–15', 120, '3–5 séries'], ['Lying_Leg_Curls', 3, '6–10', 90, '3–4 séries'], ['Standing_Calf_Raises', 4, '6–10', 60, 'fonte: "calf exercise"']] },
      { nome: 'Superior Hipertrofia', ex: [['Barbell_Incline_Bench_Press_-_Medium_Grip', 3, '8–12', 90, '3–4 séries'], ['Dumbbell_Flyes', 3, '8–12', 60, '3–4 séries'], ['Seated_Cable_Rows', 3, '8–12', 90, '3–4 séries'], ['One-Arm_Dumbbell_Row', 3, '8–12', 75, '3–4 séries'], ['Side_Lateral_Raise', 3, '8–12', 60, '3–4 séries'], ['Incline_Dumbbell_Curl', 3, '8–12', 60, '3–4 séries'], ['Triceps_Pushdown', 3, '8–12', 60, '3–4 séries']] },
      { nome: 'Inferior Hipertrofia', ex: [['Front_Barbell_Squat', 3, '8–12', 120, '3–4 séries'], ['Barbell_Lunge', 3, '8–12', 90, '3–4 séries'], ['Leg_Extensions', 3, '10–15', 60, '3–4 séries'], ['Seated_Leg_Curl', 3, '10–15', 60, '3–4 séries'], ['Seated_Calf_Raise', 3, '8–12', 60, '3–4 séries'], ['Calf_Press_On_The_Leg_Press_Machine', 3, '8–12', 60, '3–4 séries']] }
    ] },

  /* ---------- 7. PPL 3x (montado) ---------- */
  { id: 'ppl3', nome: 'Push Pull Legs 3x', nivel: 1, objetivo: ['hipertrofia', 'definicao'], dias: 3, semana: ['Seg', 'Qua', 'Sex'],
    duracao: 'contínuo', min: 60,
    fonte: { tipo: 'montado', nome: 'Divisão PPL clássica; volume pelo ACSM 2026' },
    resumo: 'Empurrar, puxar e pernas uma vez por semana cada. Simples, mas cada músculo só 1x por semana.',
    regras: ['Push, Pull, Legs em sequência', 'Com 4 ou 5 dias livres, prefira Upper/Lower ou o PPL 6x', 'Dupla progressão'],
    treinos: [
      { nome: 'Push · Peito, ombros e tríceps', ex: [['Incline_Dumbbell_Press', 3, '6–10', 120], ['Machine_Bench_Press', 3, '8–12', 90], ['Dumbbell_Shoulder_Press', 3, '8–12', 90], ['Side_Lateral_Raise', 4, '12–15', 45], ['Cable_Crossover', 2, '12–15', 60], ['Triceps_Pushdown_-_Rope_Attachment', 3, '10–12', 60], ['Cable_Rope_Overhead_Triceps_Extension', 2, '10–12', 60]] },
      { nome: 'Pull · Costas e bíceps', ex: [['Wide-Grip_Lat_Pulldown', 3, '8–12', 90], ['Bent_Over_Barbell_Row', 3, '6–10', 120], ['Seated_Cable_Rows', 3, '10–12', 90], ['Straight-Arm_Pulldown', 2, '12–15', 60], ['Face_Pull', 3, '12–15', 45], ['EZ-Bar_Curl', 3, '8–12', 60], ['Hammer_Curls', 2, '10–12', 60]] },
      { nome: 'Legs · Pernas e abdômen', ex: [['Barbell_Squat', 3, '6–10', 150], ['Romanian_Deadlift', 3, '8–10', 120], ['Leg_Press', 3, '10–12', 90], ['Leg_Extensions', 3, '12–15', 60], ['Lying_Leg_Curls', 3, '10–12', 60], ['Standing_Calf_Raises', 4, '10–15', 45], ['Cable_Crunch', 3, '12–15', 45]] }
    ] },

  /* ---------- 8. PPL 6x (Reddit, metallicadpa) ---------- */
  { id: 'ppl6', nome: 'PPL 6x (Reddit, metallicadpa)', nivel: 2, objetivo: ['hipertrofia', 'forca'], dias: 6, semana: ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'],
    duracao: 'contínuo (progressão linear)', min: 65,
    fonte: { tipo: 'original', nome: 'A Linear Progression Based PPL, u/metallicadpa, r/Fitness (via Liftosaur)', url: 'https://www.reddit.com/r/Fitness/comments/37ylk5/a_linear_progression_based_ppl_program_for/' },
    resumo: 'Cada músculo 2x por semana. Básicos com progressão linear e última série até o máximo com boa técnica.',
    regras: ['Pull, Push, Legs, Pull, Push, Legs e 1 dia de descanso', 'Básico: completou todas as séries e reps, +2,5 kg (terra +5 kg)', 'Última série "5+": máximo de reps sem perder a técnica', 'Acessórios: dupla progressão 8–12', 'Falhou 3 sessões seguidas num básico: tire 10% e volte a subir', 'Descansos são padrão do app'],
    treinos: [
      { nome: 'Pull A · Terra', ex: [['Barbell_Deadlift', 1, '5+', 180, 'série única até o máximo'], ['Wide-Grip_Lat_Pulldown', 3, '8–12', 90, 'ou barra fixa'], ['Seated_Cable_Rows', 3, '8–12', 90], ['Face_Pull', 5, '15–20', 45], ['Hammer_Curls', 4, '8–12', 60], ['Dumbbell_Bicep_Curl', 4, '8–12', 60]] },
      { nome: 'Push A · Supino', ex: [['Barbell_Bench_Press_-_Medium_Grip', 5, '5 (última 5+)', 180, '4×5 + 1×5+'], ['Standing_Military_Press', 3, '8–12', 90], ['Incline_Dumbbell_Press', 3, '8–12', 90], ['Triceps_Pushdown', 3, '8–12', 60], ['Standing_Dumbbell_Triceps_Extension', 3, '8–12', 60], ['Side_Lateral_Raise', 6, '15–20', 45]] },
      { nome: 'Legs A', ex: [['Barbell_Squat', 3, '5 (última 5+)', 180, '2×5 + 1×5+'], ['Romanian_Deadlift', 3, '8–12', 120], ['Leg_Press', 3, '8–12', 90], ['Seated_Leg_Curl', 3, '8–12', 60], ['Standing_Calf_Raises', 5, '8–12', 45]] },
      { nome: 'Pull B · Remada', ex: [['Bent_Over_Barbell_Row', 5, '5 (última 5+)', 180, '4×5 + 1×5+'], ['Wide-Grip_Lat_Pulldown', 3, '8–12', 90, 'ou barra fixa'], ['Seated_Cable_Rows', 3, '8–12', 90], ['Face_Pull', 5, '15–20', 45], ['Hammer_Curls', 4, '8–12', 60], ['Dumbbell_Bicep_Curl', 4, '8–12', 60]] },
      { nome: 'Push B · Desenvolvimento', ex: [['Standing_Military_Press', 5, '5 (última 5+)', 180, '4×5 + 1×5+'], ['Barbell_Bench_Press_-_Medium_Grip', 3, '8–12', 90], ['Incline_Dumbbell_Press', 3, '8–12', 90], ['Triceps_Pushdown', 3, '8–12', 60], ['Standing_Dumbbell_Triceps_Extension', 3, '8–12', 60], ['Side_Lateral_Raise', 6, '15–20', 45]] },
      { nome: 'Legs B', ex: [['Barbell_Squat', 3, '5 (última 5+)', 180, '2×5 + 1×5+'], ['Romanian_Deadlift', 3, '8–12', 120], ['Leg_Press', 3, '8–12', 90], ['Seated_Leg_Curl', 3, '8–12', 60], ['Standing_Calf_Raises', 5, '8–12', 45]] }
    ] },

  /* ---------- 9. ABC (montado, estilo academia BR) ---------- */
  { id: 'abc', nome: 'ABC Clássico', nivel: 1, objetivo: ['hipertrofia', 'definicao'], dias: 3, diasOpc: [3, 4, 5], semana: ['Seg', 'Qua', 'Sex'],
    duracao: 'contínuo', min: 55,
    fonte: { tipo: 'montado', nome: 'Divisão ABC comum nas academias do Brasil; volume pelo ACSM 2026' },
    resumo: 'A peito, ombros e tríceps; B costas e bíceps; C pernas. Feito 5x na semana em sequência contínua, cada músculo fica perto de 2x.',
    regras: ['Sequência contínua A, B, C, A, B… sem recomeçar no A', 'Com 3 dias: cada músculo 1x/semana; com 5 dias: ~1,7x', 'Dupla progressão'],
    treinos: [
      { nome: 'A · Peito, ombros e tríceps', ex: [['Incline_Dumbbell_Press', 3, '8–12', 90], ['Machine_Bench_Press', 3, '8–12', 90], ['Cable_Crossover', 3, '12–15', 60], ['Machine_Shoulder_Military_Press', 3, '8–12', 90], ['Side_Lateral_Raise', 3, '12–15', 45], ['Triceps_Pushdown_-_Rope_Attachment', 3, '10–12', 60], ['Cable_Rope_Overhead_Triceps_Extension', 2, '10–12', 60]] },
      { nome: 'B · Costas e bíceps', ex: [['Wide-Grip_Lat_Pulldown', 3, '8–12', 90], ['Leverage_Iso_Row', 3, '8–12', 90], ['Seated_Cable_Rows', 3, '10–12', 90], ['Straight-Arm_Pulldown', 2, '12–15', 60], ['Reverse_Machine_Flyes', 3, '12–15', 45], ['EZ-Bar_Curl', 3, '8–12', 60], ['Hammer_Curls', 2, '10–12', 60]] },
      { nome: 'C · Pernas e abdômen', ex: [['Leg_Press', 4, '10–12', 120], ['Smith_Machine_Squat', 3, '8–10', 120], ['Stiff-Legged_Dumbbell_Deadlift', 3, '10–12', 90], ['Leg_Extensions', 3, '12–15', 60], ['Seated_Leg_Curl', 3, '10–12', 60], ['Calf_Press_On_The_Leg_Press_Machine', 4, '12–15', 45], ['Cable_Crunch', 3, '12–15', 45]] }
    ] },

  /* ---------- 10. ABCD 4x (montado) ---------- */
  { id: 'abcd', nome: 'ABCD 4x', nivel: 2, objetivo: ['hipertrofia', 'definicao'], dias: 4, semana: ['Seg', 'Ter', 'Qui', 'Sex'],
    duracao: 'contínuo', min: 55,
    fonte: { tipo: 'montado', nome: 'Divisão ABCD comum no Brasil; volume pelo ACSM 2026' },
    resumo: 'Peito e tríceps, costas e bíceps, pernas, ombros e abdômen. Cada grupo 1x por semana, com mais exercícios por grupo.',
    regras: ['A, B, C, D em sequência', 'Músculos 1x/semana: priorize carga e técnica', 'Dupla progressão'],
    treinos: [
      { nome: 'A · Peito e tríceps', ex: [['Barbell_Bench_Press_-_Medium_Grip', 3, '6–10', 120], ['Incline_Dumbbell_Press', 3, '8–12', 90], ['Butterfly', 3, '12–15', 60], ['Cable_Crossover', 2, '12–15', 60], ['Triceps_Pushdown_-_Rope_Attachment', 3, '10–12', 60], ['EZ-Bar_Skullcrusher', 3, '8–12', 60]] },
      { nome: 'B · Costas e bíceps', ex: [['Wide-Grip_Lat_Pulldown', 3, '8–12', 90], ['Bent_Over_Barbell_Row', 3, '6–10', 120], ['One-Arm_Dumbbell_Row', 3, '8–12', 75], ['Straight-Arm_Pulldown', 2, '12–15', 60], ['Barbell_Curl', 3, '8–12', 60], ['Alternate_Incline_Dumbbell_Curl', 2, '10–12', 60], ['Hammer_Curls', 2, '10–12', 60]] },
      { nome: 'C · Pernas', ex: [['Barbell_Squat', 3, '6–10', 150], ['Leg_Press', 3, '10–12', 120], ['Romanian_Deadlift', 3, '8–10', 120], ['Leg_Extensions', 3, '12–15', 60], ['Lying_Leg_Curls', 3, '10–12', 60], ['Standing_Calf_Raises', 4, '10–15', 45]] },
      { nome: 'D · Ombros e abdômen', ex: [['Dumbbell_Shoulder_Press', 3, '8–12', 90], ['Side_Lateral_Raise', 4, '12–15', 45], ['Reverse_Machine_Flyes', 3, '12–15', 45], ['Face_Pull', 2, '12–15', 45], ['Barbell_Shrug', 3, '10–12', 60], ['Cable_Crunch', 3, '12–15', 45], ['Hanging_Leg_Raise', 3, '10–15', 45]] }
    ] },

  /* ---------- 11. ABCDE 5x (montado) ---------- */
  { id: 'abcde', nome: 'ABCDE 5x', nivel: 3, objetivo: ['hipertrofia'], dias: 5, semana: ['Seg', 'Ter', 'Qua', 'Qui', 'Sex'],
    duracao: 'contínuo', min: 55,
    fonte: { tipo: 'montado', nome: 'Divisão "bro split" tradicional do fisiculturismo; volume pelo ACSM 2026' },
    resumo: 'Um grupo por dia. Muito volume por treino, cada músculo 1x por semana.',
    regras: ['A peito, B costas, C pernas, D ombros, E braços', 'A evidência favorece 2x/semana com o mesmo volume; escolha se você prefere treinos focados', 'Dupla progressão'],
    treinos: [
      { nome: 'A · Peito', ex: [['Barbell_Bench_Press_-_Medium_Grip', 4, '6–10', 120], ['Incline_Dumbbell_Press', 3, '8–12', 90], ['Machine_Bench_Press', 3, '10–12', 90], ['Butterfly', 3, '12–15', 60], ['Cable_Crossover', 3, '12–15', 60], ['Cable_Crunch', 3, '12–15', 45]] },
      { nome: 'B · Costas', ex: [['Wide-Grip_Lat_Pulldown', 4, '8–12', 90], ['Bent_Over_Barbell_Row', 3, '6–10', 120], ['Seated_Cable_Rows', 3, '10–12', 90], ['One-Arm_Dumbbell_Row', 3, '8–12', 75], ['Straight-Arm_Pulldown', 3, '12–15', 60], ['Hyperextensions_Back_Extensions', 2, '12–15', 60]] },
      { nome: 'C · Pernas', ex: [['Barbell_Squat', 4, '6–10', 150], ['Leg_Press', 3, '10–12', 120], ['Romanian_Deadlift', 3, '8–10', 120], ['Leg_Extensions', 3, '12–15', 60], ['Lying_Leg_Curls', 3, '10–12', 60], ['Seated_Leg_Curl', 2, '12–15', 60], ['Standing_Calf_Raises', 4, '10–15', 45]] },
      { nome: 'D · Ombros', ex: [['Dumbbell_Shoulder_Press', 4, '8–12', 90], ['Side_Lateral_Raise', 4, '12–15', 45], ['Upright_Cable_Row', 3, '10–12', 60], ['Reverse_Machine_Flyes', 3, '12–15', 45], ['Face_Pull', 3, '12–15', 45], ['Dumbbell_Shrug', 3, '10–12', 60], ['Hanging_Leg_Raise', 3, '10–15', 45]] },
      { nome: 'E · Braços', ex: [['EZ-Bar_Curl', 3, '8–12', 60], ['Close-Grip_Barbell_Bench_Press', 3, '6–10', 90], ['Alternate_Incline_Dumbbell_Curl', 3, '10–12', 60], ['Triceps_Pushdown_-_Rope_Attachment', 3, '10–12', 60], ['Hammer_Curls', 3, '10–12', 60], ['Cable_Rope_Overhead_Triceps_Extension', 3, '10–12', 60], ['Seated_Calf_Raise', 3, '12–15', 45]] }
    ] },

  /* ---------- 12. Upper/Lower + PPL 5x (montado) ---------- */
  { id: 'ulppl5', nome: 'Upper/Lower + PPL 5x', nivel: 2, objetivo: ['hipertrofia', 'definicao'], dias: 5, semana: ['Seg', 'Ter', 'Qui', 'Sex', 'Sáb'],
    duracao: 'contínuo', min: 60,
    fonte: { tipo: 'montado', nome: 'Híbrido popular; reaproveita os treinos dos planos Upper/Lower 4x e PPL 3x' },
    resumo: 'Superior, Inferior, e depois Push, Pull, Legs. Cada músculo 2x por semana em 5 dias.',
    regras: ['Seg Superior, Ter Inferior, Qui Push, Sex Pull, Sáb Legs', 'Dupla progressão'],
    treinos: 'ul4[0], ul4[1], ppl3[0], ppl3[1], ppl3[2] (copiar ao gerar data/planos.js)' },

  /* ---------- 13. PHAT (Layne Norton) ---------- */
  { id: 'phat', nome: 'PHAT (Layne Norton)', nivel: 3, objetivo: ['hipertrofia', 'forca'], dias: 5, semana: ['Seg', 'Ter', 'Qui', 'Sex', 'Sáb'],
    duracao: 'contínuo', min: 85,
    fonte: { tipo: 'original', nome: 'PHAT, Layne Norton (detalhado pela StrengthLog)', url: 'https://www.strengthlog.com/phat-workout-routine/' },
    resumo: 'Dois dias de força e três de hipertrofia. Muito volume: para avançados.',
    regras: ['Dia 1 Superior Força, 2 Inferior Força, descanso, 4 Costas e ombros, 5 Inferior Hipertrofia, 6 Peito e braços, descanso', 'Básicos dos dias de hipertrofia com ~85% da carga do dia de força', 'Descanso: 3–5 min força, até 3 min hipertrofia'],
    treinos: [
      { nome: 'Superior Força', ex: [['Bent_Over_Barbell_Row', 3, '3–5', 180], ['Pullups', 2, '6–10', 150], ['Wide-Grip_Lat_Pulldown', 2, '6–10', 120], ['Dumbbell_Bench_Press', 3, '3–5', 180], ['Parallel_Bar_Dip', 2, '6–10', 120], ['Dumbbell_Shoulder_Press', 3, '6–10', 120], ['EZ-Bar_Curl', 3, '6–10', 90], ['Lying_Triceps_Press', 3, '6–10', 90]] },
      { nome: 'Inferior Força', ex: [['Barbell_Squat', 3, '3–5', 180], ['Hack_Squat', 2, '6–10', 150], ['Leg_Extensions', 2, '6–10', 90], ['Stiff-Legged_Barbell_Deadlift', 3, '5–8', 150], ['Lying_Leg_Curls', 2, '6–10', 90], ['Standing_Calf_Raises', 3, '6–10', 60], ['Seated_Calf_Raise', 2, '6–10', 60]] },
      { nome: 'Costas e ombros Hipertrofia', ex: [['Bent_Over_Barbell_Row', 4, '8–10', 120, '~85% da carga do dia de força'], ['Wide-Grip_Lat_Pulldown', 3, '8–12', 90], ['Seated_Cable_Rows', 3, '8–12', 90], ['One-Arm_Dumbbell_Row', 2, '12–15', 60], ['Close-Grip_Front_Lat_Pulldown', 2, '15–20', 60], ['Dumbbell_Shoulder_Press', 3, '8–12', 90], ['Upright_Barbell_Row', 2, '12–15', 60], ['Side_Lateral_Raise', 3, '12–20', 45]] },
      { nome: 'Inferior Hipertrofia', ex: [['Barbell_Squat', 4, '8–10', 150, '~85% da carga do dia de força'], ['Hack_Squat', 3, '8–12', 120], ['Leg_Press', 2, '12–15', 90], ['Leg_Extensions', 3, '15–20', 60], ['Romanian_Deadlift', 3, '8–12', 120], ['Lying_Leg_Curls', 2, '12–15', 60], ['Seated_Leg_Curl', 2, '15–20', 60], ['Donkey_Calf_Raises', 4, '10–15', 45], ['Seated_Calf_Raise', 3, '15–20', 45]] },
      { nome: 'Peito e braços Hipertrofia', ex: [['Dumbbell_Bench_Press', 4, '8–10', 120, '~85% da carga do dia de força'], ['Incline_Dumbbell_Press', 3, '8–12', 90], ['Machine_Bench_Press', 3, '12–15', 60], ['Incline_Cable_Flye', 2, '15–20', 60], ['Preacher_Curl', 3, '8–12', 60], ['Concentration_Curls', 2, '12–15', 45], ['Spider_Curl', 2, '15–20', 45], ['Standing_Overhead_Barbell_Triceps_Extension', 3, '8–12', 60], ['Triceps_Pushdown_-_Rope_Attachment', 2, '12–15', 45], ['Tricep_Dumbbell_Kickback', 2, '15–20', 45]] }
    ] }
];

/* Montagem na carga: ulppl5 reaproveita treinos do ul4 e do ppl3; ini6 usa window.PLANO (data/plano.js). */
(function () {
  const by = Object.fromEntries(window.PLANOS.map(p => [p.id, p]));
  const cp = t => ({ nome: t.nome, ex: t.ex.map(e => e.slice()) });
  by.ulppl5.treinos = [by.ul4.treinos[0], by.ul4.treinos[1], by.ppl3.treinos[0], by.ppl3.treinos[1], by.ppl3.treinos[2]].map(cp);
})();
