/* Plano para iniciantes: 6 meses, cada mês aumenta volume, intensidade e variedade.
   Cada exercício: [id do Free Exercise DB, séries, repetições, descanso em segundos]. */
window.PLANO = [
  {
    mes: 1, titulo: 'Adaptação', divisao: 'Corpo inteiro, 3x por semana',
    dias: ['Seg', 'Qua', 'Sex'],
    objetivo: 'Aprender os movimentos com segurança, quase tudo em máquinas. A carga é leve: termine cada série sentindo que faria mais 3 ou 4 repetições.',
    regras: ['2 séries de 12 a 15 repetições', 'Descanso de 60 a 90 s', 'Alterne A e B: Seg A, Qua B, Sex A; na semana seguinte começa no B', '10 min de esteira, bicicleta ou elíptico no fim'],
    treinos: [
      { nome: 'Corpo inteiro A', ex: [['Leg_Press', 2, '12–15', 90], ['Machine_Bench_Press', 2, '12–15', 75], ['Wide-Grip_Lat_Pulldown', 2, '12–15', 75], ['Seated_Leg_Curl', 2, '12–15', 60], ['Machine_Shoulder_Military_Press', 2, '12–15', 60], ['Plank', 2, '20–30 s', 45]] },
      { nome: 'Corpo inteiro B', ex: [['Leg_Extensions', 2, '12–15', 60], ['Seated_Cable_Rows', 2, '12–15', 75], ['Butterfly', 2, '12–15', 60], ['Butt_Lift_Bridge', 2, '12–15', 60], ['Standing_Calf_Raises', 2, '15', 45], ['Crunches', 2, '12–15', 45]] }
    ]
  },
  {
    mes: 2, titulo: 'Base', divisao: 'Corpo inteiro, 3x por semana',
    dias: ['Seg', 'Qua', 'Sex'],
    objetivo: 'Mais uma série por exercício e entrada dos halteres. Termine as séries com 2 ou 3 repetições sobrando.',
    regras: ['3 séries de 10 a 12 repetições', 'Descanso de 75 a 90 s', 'Alterne A e B, como no mês 1', 'Suba a carga quando fizer 12 repetições em todas as séries'],
    treinos: [
      { nome: 'Corpo inteiro A', ex: [['Leg_Press', 3, '10–12', 90], ['Dumbbell_Bench_Press', 3, '10–12', 90], ['Wide-Grip_Lat_Pulldown', 3, '10–12', 90], ['Lying_Leg_Curls', 3, '10–12', 60], ['Dumbbell_Shoulder_Press', 3, '10–12', 75], ['Triceps_Pushdown_-_Rope_Attachment', 2, '12', 60], ['Plank', 3, '30 s', 45]] },
      { nome: 'Corpo inteiro B', ex: [['Smith_Machine_Squat', 3, '10–12', 90], ['Seated_Cable_Rows', 3, '10–12', 90], ['Incline_Dumbbell_Press', 3, '10–12', 90], ['Leg_Extensions', 3, '12', 60], ['Side_Lateral_Raise', 3, '12–15', 60], ['Dumbbell_Bicep_Curl', 2, '12', 60], ['Crunches', 3, '15', 45]] }
    ]
  },
  {
    mes: 3, titulo: 'Superior e inferior', divisao: '4x por semana, superior/inferior',
    dias: ['Seg', 'Ter', 'Qui', 'Sex'],
    objetivo: 'Dividir o corpo em dois permite mais exercícios por músculo. Cada músculo continua sendo treinado 2x por semana.',
    regras: ['3 séries de 8 a 12 repetições', '90 s nos exercícios grandes, 60 s nos isolados', 'Seg Superior A, Ter Inferior A, Qui Superior B, Sex Inferior B', 'Dupla progressão: bateu 12 em todas as séries, suba a carga'],
    treinos: [
      { nome: 'Superior A', ex: [['Incline_Dumbbell_Press', 3, '8–12', 90], ['Leverage_Iso_Row', 3, '8–12', 90], ['Machine_Shoulder_Military_Press', 3, '8–12', 90], ['Close-Grip_Front_Lat_Pulldown', 3, '10–12', 75], ['Side_Lateral_Raise', 3, '12–15', 60], ['Triceps_Pushdown_-_Rope_Attachment', 2, '10–12', 60], ['EZ-Bar_Curl', 2, '10–12', 60]] },
      { nome: 'Inferior A', ex: [['Smith_Machine_Squat', 3, '8–12', 120], ['Stiff-Legged_Dumbbell_Deadlift', 3, '10–12', 90], ['Leg_Extensions', 3, '12', 60], ['Seated_Leg_Curl', 3, '10–12', 60], ['Standing_Calf_Raises', 3, '12–15', 45], ['Cable_Crunch', 3, '12–15', 45]] },
      { nome: 'Superior B', ex: [['Machine_Bench_Press', 3, '8–12', 90], ['One-Arm_Dumbbell_Row', 3, '10–12', 75], ['Wide-Grip_Lat_Pulldown', 3, '8–12', 90], ['Cable_Crossover', 3, '12–15', 60], ['Face_Pull', 3, '12–15', 60], ['Hammer_Curls', 2, '10–12', 60], ['Cable_Rope_Overhead_Triceps_Extension', 2, '10–12', 60]] },
      { nome: 'Inferior B', ex: [['Leg_Press', 3, '10–12', 90], ['Barbell_Hip_Thrust', 3, '10–12', 90], ['Dumbbell_Lunges', 2, '10 cada perna', 75], ['Lying_Leg_Curls', 3, '10–12', 60], ['Seated_Calf_Raise', 3, '15', 45], ['Flat_Bench_Lying_Leg_Raise', 3, '12–15', 45]] }
    ]
  },
  {
    mes: 4, titulo: 'Empurrar, puxar e pernas', divisao: 'ABC, de 3 a 5x por semana',
    dias: ['Seg', 'Ter', 'Qua', 'Sex', 'Sáb'],
    objetivo: 'Entrada dos exercícios com barra livre. Faça os primeiros com um professor por perto até a técnica ficar firme.',
    regras: ['3 a 4 séries de 8 a 12 repetições', '90 a 120 s nos compostos, 60 s nos isolados', 'Sequência contínua A, B, C sem recomeçar na segunda', 'Semana 4: corte uma série de cada exercício (semana leve)'],
    treinos: [
      { nome: 'A · Peito, ombros e tríceps', ex: [['Barbell_Bench_Press_-_Medium_Grip', 4, '8–10', 120], ['Incline_Dumbbell_Press', 3, '10–12', 90], ['Cable_Crossover', 3, '12–15', 60], ['Dumbbell_Shoulder_Press', 3, '8–12', 90], ['Side_Lateral_Raise', 3, '12–15', 60], ['Triceps_Pushdown_-_Rope_Attachment', 3, '10–12', 60], ['Cable_Rope_Overhead_Triceps_Extension', 2, '12', 60]] },
      { nome: 'B · Costas e bíceps', ex: [['Wide-Grip_Lat_Pulldown', 4, '8–12', 90], ['Bent_Over_Barbell_Row', 3, '8–10', 120], ['Seated_Cable_Rows', 3, '10–12', 90], ['Straight-Arm_Pulldown', 2, '12–15', 60], ['Reverse_Machine_Flyes', 3, '12–15', 60], ['EZ-Bar_Curl', 3, '8–12', 60], ['Hammer_Curls', 2, '10–12', 60]] },
      { nome: 'C · Pernas e abdômen', ex: [['Barbell_Full_Squat', 4, '8–10', 120], ['Leg_Press', 3, '10–12', 90], ['Romanian_Deadlift', 3, '8–10', 120], ['Leg_Extensions', 3, '12–15', 60], ['Lying_Leg_Curls', 3, '10–12', 60], ['Standing_Calf_Raises', 4, '12–15', 45], ['Cable_Crunch', 3, '15', 45]] }
    ]
  },
  {
    mes: 5, titulo: 'Mais carga', divisao: 'ABC, de 4 a 5x por semana',
    dias: ['Seg', 'Ter', 'Qua', 'Sex', 'Sáb'],
    objetivo: 'Faixas de repetição mais baixas nos exercícios grandes para ganhar força. Variações novas para estimular o músculo de outro jeito.',
    regras: ['Compostos: 4 séries de 6 a 10', 'Isolados: 3 séries de 10 a 15', 'Termine as séries com 1 ou 2 repetições sobrando', 'Semana 4 leve, como no mês 4'],
    treinos: [
      { nome: 'A · Peito, ombros e tríceps', ex: [['Barbell_Incline_Bench_Press_-_Medium_Grip', 4, '6–10', 120], ['Dumbbell_Bench_Press', 3, '8–10', 90], ['Dumbbell_Flyes', 3, '10–12', 60], ['Machine_Shoulder_Military_Press', 4, '6–10', 90], ['One-Arm_Side_Laterals', 3, '12–15', 45], ['Dip_Machine', 3, '8–12', 75], ['EZ-Bar_Skullcrusher', 3, '10–12', 60]] },
      { nome: 'B · Costas e bíceps', ex: [['Pullups', 4, '6–10', 120], ['T-Bar_Row_with_Handle', 4, '6–10', 120], ['One-Arm_Dumbbell_Row', 3, '8–12', 75], ['Face_Pull', 3, '12–15', 60], ['Alternate_Incline_Dumbbell_Curl', 3, '8–12', 60], ['Cable_Hammer_Curls_-_Rope_Attachment', 3, '10–12', 60]] },
      { nome: 'C · Pernas e abdômen', ex: [['Hack_Squat', 4, '6–10', 120], ['Barbell_Hip_Thrust', 4, '8–10', 90], ['Stiff-Legged_Barbell_Deadlift', 3, '8–10', 120], ['Split_Squat_with_Dumbbells', 3, '10 cada perna', 75], ['Seated_Leg_Curl', 3, '10–12', 60], ['Seated_Calf_Raise', 4, '12–15', 45], ['Hanging_Leg_Raise', 3, '10–15', 60]] }
    ]
  },
  {
    mes: 6, titulo: 'Intermediário', divisao: 'ABCD, 4 ou 5x por semana',
    dias: ['Seg', 'Ter', 'Qui', 'Sex'],
    objetivo: 'Um dia só para ombros dá mais volume a um músculo que costuma ficar para trás. Depois deste mês, repita os meses 4 a 6 trocando as variações.',
    regras: ['Compostos: 4 séries de 6 a 10', 'Isolados: 3 séries de 10 a 15', 'Seg A, Ter B, Qui C, Sex D (com 5 dias, sequência contínua)', 'Depois do mês 6: reavalie cargas e recomece no mês 4 com outras variações'],
    treinos: [
      { nome: 'A · Peito e tríceps', ex: [['Barbell_Bench_Press_-_Medium_Grip', 4, '6–8', 120], ['Incline_Dumbbell_Press', 3, '8–10', 90], ['Butterfly', 3, '12–15', 60], ['Dip_Machine', 3, '8–12', 75], ['Triceps_Pushdown_-_Rope_Attachment', 3, '10–12', 60], ['Cable_Rope_Overhead_Triceps_Extension', 3, '12', 60]] },
      { nome: 'B · Costas e bíceps', ex: [['Chin-Up', 4, '6–10', 120], ['Bent_Over_Barbell_Row', 4, '6–8', 120], ['Leverage_Iso_Row', 3, '10–12', 75], ['Straight-Arm_Pulldown', 3, '12–15', 60], ['Barbell_Curl', 3, '8–10', 60], ['Hammer_Curls', 3, '10–12', 60]] },
      { nome: 'C · Pernas', ex: [['Barbell_Full_Squat', 4, '6–8', 150], ['Romanian_Deadlift', 4, '8–10', 120], ['Leg_Press', 3, '10–12', 90], ['Leg_Extensions', 3, '12–15', 60], ['Seated_Leg_Curl', 3, '10–12', 60], ['Standing_Calf_Raises', 4, '10–15', 45]] },
      { nome: 'D · Ombros e abdômen', ex: [['Dumbbell_Shoulder_Press', 4, '6–10', 90], ['Side_Lateral_Raise', 4, '12–15', 45], ['Reverse_Machine_Flyes', 3, '12–15', 60], ['Face_Pull', 3, '12–15', 60], ['Cable_Crunch', 3, '12–15', 45], ['Hanging_Leg_Raise', 3, '10–15', 60], ['Plank', 3, '45 s', 45]] }
    ]
  }
];
/* Exercícios sugeridos por grupo muscular para quem está começando (mais fáceis primeiro). */
window.SUGESTOES = {
  peito: ['Machine_Bench_Press', 'Butterfly', 'Dumbbell_Bench_Press', 'Incline_Dumbbell_Press', 'Cable_Crossover', 'Pushups'],
  costas: ['Wide-Grip_Lat_Pulldown', 'Seated_Cable_Rows', 'Leverage_Iso_Row', 'Close-Grip_Front_Lat_Pulldown', 'One-Arm_Dumbbell_Row', 'Straight-Arm_Pulldown'],
  ombros: ['Machine_Shoulder_Military_Press', 'Side_Lateral_Raise', 'Dumbbell_Shoulder_Press', 'Reverse_Machine_Flyes', 'Face_Pull'],
  biceps: ['Dumbbell_Bicep_Curl', 'Hammer_Curls', 'EZ-Bar_Curl', 'Cable_Hammer_Curls_-_Rope_Attachment'],
  triceps: ['Triceps_Pushdown_-_Rope_Attachment', 'Triceps_Pushdown', 'Cable_Rope_Overhead_Triceps_Extension', 'Dip_Machine'],
  quadriceps: ['Leg_Press', 'Leg_Extensions', 'Smith_Machine_Squat', 'Dumbbell_Squat', 'Hack_Squat'],
  posterior: ['Seated_Leg_Curl', 'Lying_Leg_Curls', 'Stiff-Legged_Dumbbell_Deadlift', 'Romanian_Deadlift'],
  gluteos: ['Butt_Lift_Bridge', 'Barbell_Hip_Thrust', 'Thigh_Abductor', 'Dumbbell_Lunges'],
  panturrilha: ['Standing_Calf_Raises', 'Seated_Calf_Raise', 'Calf_Press_On_The_Leg_Press_Machine'],
  abdomen: ['Plank', 'Crunches', 'Cable_Crunch', 'Flat_Bench_Lying_Leg_Raise']
};
