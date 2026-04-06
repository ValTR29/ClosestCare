/**
 * Modelos de Rotina Pré-construídos - Português (Portugal)
 * Rotinas de exercícios concebidas por especialistas para várias necessidades
 */

import {RoutineDifficulty} from '@/types/custom-routine'

export type RoutineCategory =
  | 'flexibility'
  | 'strength'
  | 'balance'
  | 'cardio'
  | 'mobility'
  | 'rehabilitation'

export interface RoutineTemplate {
  id: string
  name: string
  description: string
  category: RoutineCategory
  difficulty: RoutineDifficulty
  duration: number
  exercises: Array<{
    activityId: number
    duration?: number
    sets?: number
    repetitions?: number
    restBetweenSets?: number
    notes?: string
  }>
  tags: string[]
  benefits: string[]
  recommendations: string[]
}

export const ROUTINE_TEMPLATES_PT_PT: RoutineTemplate[] = [
  // Flexibilidade e Mobilidade
  {
    id: 'morning-mobility',
    name: 'Rotina Matinal de Mobilidade',
    description: 'Alongamentos suaves para começar o dia revigorado e energizado',
    category: 'mobility',
    difficulty: 'beginner',
    duration: 15,
    exercises: [
      { activityId: 1, duration: 5, notes: 'Foco em rotações de pescoço e ombros' },
      { activityId: 3, duration: 5, notes: 'Alongamentos suaves sentado' },
      { activityId: 5, duration: 5, notes: 'Alongamentos leves para as pernas' },
    ],
    tags: ['manhã', 'sentado', 'baixo-impacto'],
    benefits: [
      'Melhora a flexibilidade',
      'Reduz a rigidez matinal',
      'Despertar suave para as articulações',
      'Pode ser feito na cama ou cadeira',
    ],
    recommendations: [
      'Melhor fazer logo pela manhã',
      'Pode ser realizado sentado ou deitado',
      'Perfeito para quem tem mobilidade limitada',
    ],
  },

  {
    id: 'full-body-stretch',
    name: 'Alongamento de Corpo Inteiro',
    description: 'Rotina abrangente de alongamento para flexibilidade e relaxamento',
    category: 'flexibility',
    difficulty: 'beginner',
    duration: 20,
    exercises: [
      { activityId: 1, duration: 5, notes: 'Alongamentos da parte superior do corpo' },
      { activityId: 3, duration: 5, notes: 'Alongamentos do tronco e das costas' },
      { activityId: 5, duration: 5, notes: 'Alongamentos da parte inferior do corpo' },
      { activityId: 7, duration: 5, notes: 'Relaxamento e arrefecimento' },
    ],
    tags: ['flexibilidade', 'relaxamento', 'recuperação'],
    benefits: [
      'Aumenta a amplitude de movimento',
      'Reduz a tensão muscular',
      'Promove o relaxamento',
      'Melhora a postura',
    ],
    recommendations: [
      'Óptimo após um treino ou antes de dormir',
      'Mantenha cada alongamento por 15-30 segundos',
      'Respire profundamente durante todo o exercício',
    ],
  },

  // Equilíbrio e Estabilidade
  {
    id: 'balance-basics',
    name: 'Fundamentos de Equilíbrio',
    description: 'Exercícios essenciais de equilíbrio para melhorar a estabilidade e prevenir quedas',
    category: 'balance',
    difficulty: 'beginner',
    duration: 15,
    exercises: [
      { activityId: 2, sets: 3, repetitions: 10, restBetweenSets: 30, notes: 'Use uma cadeira para apoio' },
      { activityId: 4, sets: 2, repetitions: 8, restBetweenSets: 45, notes: 'Fique perto de uma parede' },
      { activityId: 6, duration: 5, notes: 'Caminhada calcanhar-ponta' },
    ],
    tags: ['equilíbrio', 'prevenção-quedas', 'segurança'],
    benefits: [
      'Reduz o risco de quedas',
      'Melhora a coordenação',
      'Aumenta a confiança nos movimentos',
      'Fortalece os músculos estabilizadores',
    ],
    recommendations: [
      'Tenha sempre uma cadeira ou parede por perto para apoio',
      'Pratique diariamente para melhores resultados',
      'Progrida lenta e com segurança',
    ],
  },

  {
    id: 'advanced-balance',
    name: 'Desafio Avançado de Equilíbrio',
    description: 'Exercícios desafiadores de equilíbrio para praticantes experientes',
    category: 'balance',
    difficulty: 'advanced',
    duration: 25,
    exercises: [
      { activityId: 2, sets: 4, repetitions: 12, restBetweenSets: 30, notes: 'Apoio numa perna com olhos fechados' },
      { activityId: 4, sets: 3, repetitions: 10, restBetweenSets: 45, notes: 'Movimentos dinâmicos de equilíbrio' },
      { activityId: 6, sets: 3, repetitions: 15, restBetweenSets: 60, notes: 'Coordenação avançada' },
      { activityId: 8, duration: 5, notes: 'Caminhada em trave de equilíbrio' },
    ],
    tags: ['equilíbrio', 'avançado', 'coordenação'],
    benefits: [
      'Desafia a propriocepção',
      'Melhora o desempenho atlético',
      'Aumenta a consciência corporal',
      'Constrói estabilidade avançada',
    ],
    recommendations: [
      'Apenas para quem tem confiança no equilíbrio básico',
      'Limpe o espaço de obstáculos',
      'Pratique com supervisão se necessário',
    ],
  },

  // Treino de Força
  {
    id: 'gentle-strength',
    name: 'Fortalecimento Suave',
    description: 'Exercícios de força de baixo impacto perfeitos para iniciantes',
    category: 'strength',
    difficulty: 'beginner',
    duration: 20,
    exercises: [
      { activityId: 2, sets: 2, repetitions: 8, restBetweenSets: 60, notes: 'Elevações de braços sentado' },
      { activityId: 4, sets: 2, repetitions: 10, restBetweenSets: 60, notes: 'Flexões na parede' },
      { activityId: 6, sets: 2, repetitions: 12, restBetweenSets: 45, notes: 'Elevações de pernas sentado' },
    ],
    tags: ['força', 'iniciante', 'baixo-impacto'],
    benefits: [
      'Constrói força funcional',
      'Melhora as atividades diárias',
      'Aumenta a densidade óssea',
      'Acelera o metabolismo',
    ],
    recommendations: [
      'Comece apenas com o peso do corpo',
      'Adicione pesos leves conforme progride',
      'Concentre-se em movimentos controlados',
    ],
  },

  {
    id: 'chair-strength',
    name: 'Força com Cadeira',
    description: 'Treino completo de força usando apenas uma cadeira para apoio',
    category: 'strength',
    difficulty: 'beginner',
    duration: 25,
    exercises: [
      { activityId: 1, sets: 3, repetitions: 10, restBetweenSets: 45, notes: 'Exercícios de braços sentado' },
      { activityId: 2, sets: 3, repetitions: 8, restBetweenSets: 60, notes: 'Agachamentos com cadeira' },
      { activityId: 3, sets: 2, repetitions: 12, restBetweenSets: 45, notes: 'Trabalho de tronco sentado' },
      { activityId: 4, sets: 2, repetitions: 10, restBetweenSets: 60, notes: 'Extensões de pernas' },
    ],
    tags: ['força', 'sentado', 'com-cadeira', 'amigável-artrite'],
    benefits: [
      'Treino totalmente sentado',
      'Seguro para mobilidade limitada',
      'Constrói força sem stress nas articulações',
      'Melhora a postura',
    ],
    recommendations: [
      'Use uma cadeira resistente sem rodas',
      'Mantenha os movimentos controlados',
      'Excelente para controlo de artrite',
    ],
  },

  {
    id: 'resistance-training',
    name: 'Treino com Faixa Elástica',
    description: 'Treino de força para todo o corpo com faixas elásticas',
    category: 'strength',
    difficulty: 'intermediate',
    duration: 30,
    exercises: [
      { activityId: 2, sets: 3, repetitions: 12, restBetweenSets: 45, notes: 'Supino com faixa' },
      { activityId: 4, sets: 3, repetitions: 10, restBetweenSets: 60, notes: 'Remadas com faixa' },
      { activityId: 6, sets: 3, repetitions: 12, restBetweenSets: 45, notes: 'Agachamentos com faixa' },
      { activityId: 8, sets: 2, repetitions: 15, restBetweenSets: 45, notes: 'Rosca bíceps com faixa' },
    ],
    tags: ['força', 'faixas-elásticas', 'corpo-inteiro'],
    benefits: [
      'Treino de resistência versátil',
      'Portátil e acessível',
      'Fortalecimento amigável para articulações',
      'Resistência progressiva',
    ],
    recommendations: [
      'Comece com resistência mais leve',
      'Certifique-se de que as faixas estão em boas condições',
      'Controle o movimento em ambas as direcções',
    ],
  },

  // Cardio e Resistência
  {
    id: 'low-impact-cardio',
    name: 'Cardio de Baixo Impacto',
    description: 'Cardio saudável para o coração sem stress nas articulações',
    category: 'cardio',
    difficulty: 'beginner',
    duration: 20,
    exercises: [
      { activityId: 5, duration: 5, notes: 'Marcha suave no lugar' },
      { activityId: 7, duration: 5, notes: 'Movimentos de cardio sentado' },
      { activityId: 9, duration: 5, notes: 'Passos laterais' },
      { activityId: 11, duration: 5, notes: 'Caminhada de arrefecimento' },
    ],
    tags: ['cardio', 'baixo-impacto', 'saúde-coração'],
    benefits: [
      'Melhora a saúde cardiovascular',
      'Queima calorias suavemente',
      'Aumenta a resistência',
      'Sem saltos ou alto impacto',
    ],
    recommendations: [
      'Mantenha um ritmo conversacional',
      'Monitorize a frequência cardíaca',
      'Mantenha-se hidratado',
    ],
  },

  {
    id: 'walking-intervals',
    name: 'Intervalos de Caminhada',
    description: 'Rotina de caminhada baseada em intervalos para aumentar o condicionamento',
    category: 'cardio',
    difficulty: 'intermediate',
    duration: 30,
    exercises: [
      { activityId: 5, duration: 5, notes: 'Aquecimento: Ritmo fácil' },
      { activityId: 7, duration: 15, notes: 'Intervalos: 2 min moderado, 1 min rápido' },
      { activityId: 9, duration: 5, notes: 'Recuperação: Ritmo fácil' },
      { activityId: 11, duration: 5, notes: 'Arrefecimento e alongamento' },
    ],
    tags: ['cardio', 'caminhada', 'intervalos', 'ao-ar-livre'],
    benefits: [
      'Acelera o metabolismo',
      'Melhora o condicionamento cardiovascular',
      'Treino eficiente em tempo',
      'Pode ser feito em qualquer lugar',
    ],
    recommendations: [
      'Use a percepção de esforço para medir a intensidade',
      'Use sapatos confortáveis para caminhar',
      'Pode ser feito dentro ou fora de casa',
    ],
  },

  // Reabilitação e Recuperação
  {
    id: 'post-surgery-gentle',
    name: 'Recuperação Pós-Cirúrgica',
    description: 'Movimentos suaves para ajudar na recuperação após cirurgia (com aprovação médica)',
    category: 'rehabilitation',
    difficulty: 'beginner',
    duration: 15,
    exercises: [
      { activityId: 1, duration: 5, notes: 'Amplitude de movimento muito suave' },
      { activityId: 3, duration: 5, notes: 'Exercícios respiratórios' },
      { activityId: 5, duration: 5, notes: 'Círculos leves de tornozelo/punho' },
    ],
    tags: ['reabilitação', 'recuperação', 'suave', 'médico'],
    benefits: [
      'Previne rigidez',
      'Mantém a circulação',
      'Auxilia o processo de cura',
      'Reintrodução suave ao movimento',
    ],
    recommendations: [
      'Obtenha SEMPRE aprovação médica primeiro',
      'Pare se sentir dor',
      'Progrida muito lentamente',
      'Siga as orientações médicas',
    ],
  },

  {
    id: 'arthritis-friendly',
    name: 'Movimento Amigável para Artrite',
    description: 'Exercícios amigáveis às articulações concebidos para controlo de artrite',
    category: 'rehabilitation',
    difficulty: 'beginner',
    duration: 20,
    exercises: [
      { activityId: 1, duration: 5, notes: 'Mobilização suave das articulações' },
      { activityId: 3, sets: 2, repetitions: 8, restBetweenSets: 60, notes: 'Exercícios de amplitude de movimento' },
      { activityId: 5, duration: 5, notes: 'Movimentos aquáticos (se possível)' },
      { activityId: 7, duration: 5, notes: 'Alongamento suave' },
    ],
    tags: ['artrite', 'saúde-articular', 'baixo-impacto', 'médico'],
    benefits: [
      'Reduz a rigidez articular',
      'Mantém a mobilidade',
      'Controla a dor naturalmente',
      'Melhora a qualidade de vida',
    ],
    recommendations: [
      'Melhor fazer quando as articulações estão mais quentes (meio da manhã)',
      'Nunca force contra dor aguda',
      'Consistência é fundamental',
      'Compressa quente antes pode ajudar',
    ],
  },

  // Rotinas Especializadas
  {
    id: 'fall-prevention',
    name: 'Programa de Prevenção de Quedas',
    description: 'Rotina abrangente focada em prevenir quedas',
    category: 'balance',
    difficulty: 'intermediate',
    duration: 30,
    exercises: [
      { activityId: 2, sets: 3, repetitions: 10, restBetweenSets: 45, notes: 'Fortalecimento de pernas' },
      { activityId: 4, sets: 3, repetitions: 8, restBetweenSets: 60, notes: 'Exercícios de equilíbrio' },
      { activityId: 6, duration: 10, notes: 'Treino de marcha' },
      { activityId: 8, sets: 2, repetitions: 12, restBetweenSets: 45, notes: 'Estabilidade do tronco' },
    ],
    tags: ['prevenção-quedas', 'equilíbrio', 'segurança', 'força'],
    benefits: [
      'Reduz significativamente o risco de quedas',
      'Aumenta a confiança',
      'Melhora o tempo de reacção',
      'Fortalece grupos musculares principais',
    ],
    recommendations: [
      'Limpe a área de obstáculos',
      'Tenha apoio por perto',
      'Pratique 3-4 vezes por semana',
      'Combine com verificações de visão e audição',
    ],
  },

  {
    id: 'posture-perfect',
    name: 'Postura Perfeita',
    description: 'Exercícios para melhorar a postura e reduzir dores nas costas',
    category: 'rehabilitation',
    difficulty: 'beginner',
    duration: 20,
    exercises: [
      { activityId: 1, duration: 5, notes: 'Apertos de omoplatas' },
      { activityId: 3, sets: 2, repetitions: 10, restBetweenSets: 45, notes: 'Activação do tronco' },
      { activityId: 5, duration: 5, notes: 'Alongamentos do flexor da anca' },
      { activityId: 7, sets: 2, repetitions: 12, restBetweenSets: 45, notes: 'Extensões das costas' },
    ],
    tags: ['postura', 'dor-costas', 'tronco', 'alinhamento'],
    benefits: [
      'Reduz dores nas costas e pescoço',
      'Melhora o alinhamento da coluna',
      'Aumenta a consciência corporal',
      'Melhora a respiração',
    ],
    recommendations: [
      'Pratique diariamente para melhores resultados',
      'Seja consciente da postura durante o dia',
      'Combine com ajustes ergonómicos',
    ],
  },

  {
    id: 'bedtime-relaxation',
    name: 'Relaxamento Nocturno',
    description: 'Alongamentos calmantes e respiração para preparar para o sono',
    category: 'flexibility',
    difficulty: 'beginner',
    duration: 15,
    exercises: [
      { activityId: 1, duration: 5, notes: 'Libertação suave de pescoço e ombros' },
      { activityId: 3, duration: 5, notes: 'Torções espinhais deitado' },
      { activityId: 5, duration: 5, notes: 'Respiração profunda e relaxamento progressivo' },
    ],
    tags: ['relaxamento', 'sono', 'alívio-stress', 'noite'],
    benefits: [
      'Promove melhor sono',
      'Reduz stress e ansiedade',
      'Liberta tensão muscular',
      'Acalma o sistema nervoso',
    ],
    recommendations: [
      'Faça na cama ou num tapete',
      'Diminua as luzes e reduza a estimulação',
      'Concentre-se em respiração profunda e lenta',
      'Pode ser feito de pijama',
    ],
  },

  {
    id: 'desk-break',
    name: 'Energizador de Pausa',
    description: 'Exercícios rápidos para combater o sedentarismo e aumentar a energia',
    category: 'mobility',
    difficulty: 'beginner',
    duration: 10,
    exercises: [
      { activityId: 1, duration: 3, notes: 'Rotações de pescoço e ombros' },
      { activityId: 3, duration: 3, notes: 'Torções espinhais sentado' },
      { activityId: 5, duration: 2, notes: 'Círculos de tornozelo e alongamentos de punho' },
      { activityId: 7, duration: 2, notes: 'Ficar em pé e caminhar levemente' },
    ],
    tags: ['trabalho-secretária', 'rápido', 'energia', 'escritório'],
    benefits: [
      'Combate a fadiga por ficar sentado',
      'Melhora a circulação',
      'Aumenta a clareza mental',
      'Reduz tensão musculoesquelética',
    ],
    recommendations: [
      'Faça a cada 1-2 horas',
      'Pode ser feito na sua secretária',
      'Configure um lembrete',
      'Perfeito para trabalhadores de escritório',
    ],
  },
]

export const ROUTINE_CATEGORIES_PT_PT = [
  { value: 'flexibility', label: 'Flexibilidade', icon: 'Zap' },
  { value: 'strength', label: 'Força', icon: 'Dumbbell' },
  { value: 'balance', label: 'Equilíbrio', icon: 'Scale' },
  { value: 'cardio', label: 'Cardio', icon: 'Heart' },
  { value: 'mobility', label: 'Mobilidade', icon: 'RotateCw' },
  { value: 'rehabilitation', label: 'Reabilitação', icon: 'Cross' },
] as const
