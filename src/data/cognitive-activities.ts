import type {CognitiveActivity} from "@/types/cognitive-activity"
// import { assessmentActivities } from './assessment-instruments'

export const cognitiveActivitiesEN: CognitiveActivity[] = [
  {
    id: "sudoku",
    title: "Sudoku",
    description: "Fill the grid with numbers 1-9 without repeating in rows, columns, or boxes.",
    image: "/images/sudoku-game.jpg",
    duration: 20,
    difficulty: "Adjustable",
    cognitiveAreas: ["Logic", "Problem Solving", "Attention"],
    materials: ["None - Interactive game"],
    steps: [],
    benefits: ["Improves logical thinking", "Enhances pattern recognition", "Boosts concentration"],
    tips: [
      "Start with easier puzzles and gradually increase difficulty",
      "Look for rows, columns, or boxes with the most numbers filled in",
      "Use process of elimination to determine possible numbers",
    ],
    instructions: [
      "Fill each empty cell with a number from 1 to 9",
      "Each row must contain all numbers from 1 to 9 without repetition",
      "Each column must contain all numbers from 1 to 9 without repetition",
      "Each 3×3 box must contain all numbers from 1 to 9 without repetition",
      "Use the hint button if you get stuck (score penalty applies)",
      "Check your answers anytime (small score penalty applies)",
    ],
    gameType: "number-game",
    gameUrl: "/cognitive/sudoku",
  },
  {
    id: "word-search",
    title: "Word Search",
    description: "Find hidden words in a grid of letters.",
    image: "/images/word-search.png",
    duration: 15,
    difficulty: "Adjustable",
    cognitiveAreas: ["Visual Processing", "Attention", "Language"],
    materials: ["None - Interactive game"],
    steps: [],
    benefits: ["Improves visual scanning abilities", "Enhances word recognition", "Maintains vocabulary skills"],
    tips: [
      "Look for the first letter of each word",
      "Words can be horizontal, vertical, or diagonal",
      "Take breaks if your eyes get tired",
    ],
    instructions: [
      "Find all the hidden words in the grid",
      "Words can be horizontal, vertical, or diagonal",
      "Click and drag from the first letter to the last letter of a word",
      "Found words will be crossed out in the word list",
      "Complete the activity as quickly as possible for a higher score",
    ],
    gameType: "word-activity",
    gameUrl: "/puzzles/word-search",
  },
  {
    id: "crossword",
    title: "Crossword Puzzle",
    description: "Fill in words based on clues in a grid pattern.",
    image: "/images/crossword.jpg",
    duration: 30,
    difficulty: "Adjustable",
    cognitiveAreas: ["Language", "Memory", "Problem Solving"],
    materials: ["None - Interactive game"],
    steps: [],
    benefits: ["Expands vocabulary", "Strengthens word recall", "Improves reasoning skills"],
    tips: [
      "Start with the shorter words",
      "Fill in answers you're certain about first",
      "Use pencil if playing on paper to make corrections easier",
    ],
    instructions: [
      "Fill in the crossword activity using the clues provided",
      "Click on a cell to select it and type a letter",
      "Use arrow keys to navigate between cells",
      "Press Tab to move to the next clue",
      "Completed words will be highlighted in the clue list",
      "Use the Check button to verify your answers (small score penalty applies)",
    ],
    gameType: "word-activity",
    gameUrl: "/puzzles/crossword",
  },
  {
    id: "word-scramble",
    title: "Word Scramble",
    description: "Unscramble letters to form words.",
    image: "/images/word-scramble.jpg",
    duration: 15,
    difficulty: "Adjustable",
    cognitiveAreas: ["Language", "Problem Solving"],
    materials: ["None - Interactive game"],
    steps: [],
    benefits: ["Improves word recognition", "Enhances problem-solving skills", "Maintains language abilities"],
    tips: [
      "Look for common letter patterns",
      "Try to identify prefixes or suffixes",
      "Rearrange letters physically or mentally",
    ],
    instructions: [
      "Rearrange the scrambled letters to form a valid word",
      "Type your answer in the input field or drag and drop letters",
      "Use the hint button if you're stuck (score penalty applies)",
      "Each word has a category hint to help you",
      "Solve all words as quickly as possible for a higher score",
    ],
    gameType: "word-activity",
    gameUrl: "/puzzles/word-scramble",
  },
  // {
  //   id: "memory-game",
  //   title: "Memory Card Game",
  //   description: "Match pairs of cards to test your memory.",
  //   image: "/images/memory-card-game.jpg",
  //   duration: 10,
  //   difficulty: "Adjustable",
  //   cognitiveAreas: ["Memory", "Attention", "Visual Processing"],
  //   materials: ["None - Interactive game"],
  //   steps: [],
  //   benefits: ["Improves short-term memory", "Enhances concentration", "Develops visual recognition"],
  //   tips: [
  //     "Try to remember the position of each card",
  //     "Focus on a few cards at a time",
  //     "Create mental associations to remember card locations",
  //   ],
  //   instructions: [
  //     "Memorize the sequence of numbers shown on screen",
  //     "After the memorization phase, recall the numbers in the correct order",
  //     "Click the number buttons or use your keyboard to input the sequence",
  //     "Each level increases the length of the sequence",
  //     "Higher difficulty levels give less time to memorize",
  //     "The game ends if you input a wrong number",
  //   ],
  //   gameType: "memory",
  //   gameUrl: "/puzzles/memory-game",
  // },
  // {
  //   id: "number-memory",
  //   title: "Number Memory",
  //   description: "Remember and recall sequences of numbers in the correct order.",
  //   image: "/images/number-memory.jpg",
  //   duration: 10,
  //   difficulty: "Adjustable",
  //   cognitiveAreas: ["Memory", "Attention", "Sequencing"],
  //   materials: ["None - Interactive game"],
  //   steps: [],
  //   benefits: ["Strengthens short-term memory", "Improves number recall", "Enhances focus"],
  //   tips: [
  //     "Try to chunk numbers together",
  //     "Create patterns or rhythms with the numbers",
  //     "Practice regularly to see improvement",
  //   ],
  //   instructions: [
  //     "Memorize the sequence of numbers shown on screen",
  //     "After the memorization phase, recall the numbers in the correct order",
  //     "Click the number buttons or use your keyboard to input the sequence",
  //     "Each level increases the length of the sequence",
  //     "Higher difficulty levels give less time to memorize",
  //     "The game ends if you input a wrong number",
  //   ],
  //   gameType: "number-game",
  //   gameUrl: "/puzzles/number-games/number-memory",
  // },
  {
    id: "math-challenge",
    title: "Math Challenge",
    description: "Solve arithmetic problems with increasing difficulty.",
    image: "/images/math-challenge.jpg",
    duration: 15,
    difficulty: "Adjustable",
    cognitiveAreas: ["Calculation", "Problem Solving", "Processing Speed"],
    materials: ["None - Interactive game"],
    steps: [],
    benefits: ["Maintains calculation skills", "Improves mental arithmetic", "Keeps the mind sharp"],
    tips: [
      "Start with easier problems",
      "Practice mental math daily",
      "Break down complex problems into simpler steps",
    ],
    instructions: [
      "Solve as many math problems as you can before time runs out",
      "Type your answer in the input field and press Enter or click Submit",
      "Problems get progressively harder based on the difficulty level",
      "Earn points for each correct answer, with bonuses for speed",
      "Higher difficulty levels give more points but have harder problems",
      "Try to beat your high score with each attempt!",
    ],
    gameType: "number-game",
    gameUrl: "/cognitive/math-challenge",
  },
  {
    id: "number-patterns",
    title: "Number Patterns",
    description: "Identify the next number in logical sequences and patterns.",
    image: "/images/number-patterns.png",
    duration: 15,
    difficulty: "Adjustable",
    cognitiveAreas: ["Logic", "Pattern Recognition", "Problem Solving"],
    materials: ["None - Interactive game"],
    steps: [],
    benefits: ["Enhances logical reasoning", "Improves pattern recognition", "Develops analytical thinking"],
    tips: [
      "Look for simple operations first (addition, subtraction)",
      "Consider multiple operations in sequence",
      "Practice with different types of patterns",
    ],
    instructions: [
      "Study the sequence of numbers to identify the pattern",
      "Enter the number that should come next in the sequence",
      "Use hints if you're stuck (score penalty applies)",
      "Patterns may involve addition, subtraction, multiplication, or other operations",
      "Higher difficulty levels have more complex patterns",
      "Try to solve patterns quickly for time bonus points",
    ],
    gameType: "number-game",
    gameUrl: "/puzzles/number-games/number-patterns",
  },
  // {
  //   id: "jigsaw-activity",
  //   title: "Jigsaw Puzzle",
  //   description: "Assemble pieces to complete an image.",
  //   image: "/jigsaw-activity-game.jpg",
  //   duration: 30,
  //   difficulty: "Adjustable",
  //   cognitiveAreas: ["Visual Processing", "Problem Solving", "Spatial Awareness"],
  //   materials: ["None - Interactive game"],
  //   steps: [],
  //   benefits: [
  //     "Improves visual-spatial reasoning",
  //     "Enhances problem-solving skills",
  //     "Promotes patience and persistence",
  //   ],
  //   tips: ["Start with the edges", "Group pieces by color or pattern", "Work on small sections at a time"],
  //   gameType: "visual-activity",
  //   gameUrl: "/puzzles/jigsaw",
  // },
  // {
  //   id: "quick-tap",
  //   title: "Quick Tap Reactions",
  //   description: "Test your reaction time by responding to visual stimuli.",
  //   image: "/images/quick-tap.jpg",
  //   duration: 5,
  //   difficulty: "Adjustable",
  //   cognitiveAreas: ["Processing Speed", "Attention", "Visual Processing"],
  //   materials: ["None - Interactive game"],
  //   steps: [],
  //   benefits: ["Improves reaction time", "Enhances visual attention", "Maintains motor coordination"],
  //   tips: [
  //     "Focus on the center of the screen to react faster.",
  //     "Try to anticipate the stimulus but don't tap too early.",
  //     "Pay close attention when the rule changes.",
  //     "The faster you react to targets, the higher your score.",
  //     "If you're struggling, try an easier difficulty level first.",
  //   ],
  //   instructions: [
  //     "Tap/click when you see the target stimulus that matches the current rule.",
  //     "The rule tells you which color and shape combination to tap (e.g., 'red circle').",
  //     "The rule changes every 5 rounds, so stay alert!",
  //     "Don't tap non-target stimuli or you'll lose a life.",
  //     "The game ends when you run out of lives.",
  //   ],
  //   gameType: "processing-speed",
  //   gameUrl: "/puzzles/quick-tap",
  // },
  // {
  //   id: "rapid-sort",
  //   title: "Rapid Sorting",
  //   description: "Sort falling items into categories as quickly as possible.",
  //   image: "/images/rapid-sort.jpg",
  //   duration: 10,
  //   difficulty: "Adjustable",
  //   cognitiveAreas: ["Processing Speed", "Decision Making", "Categorization"],
  //   materials: ["None - Interactive game"],
  //   steps: [],
  //   benefits: ["Improves decision-making speed", "Enhances categorization skills", "Boosts cognitive flexibility"],
  //   tips: ["Start with easier categories", "Focus on one item at a time", "Practice regularly to improve speed"],
  //   gameType: "processing-speed",
  //   gameUrl: "/puzzles/rapid-sort",
  // },
  // {
  //   id: "trail-making",
  //   title: "Trail Making",
  //   description: "Connect dots in sequential order to improve visual scanning.",
  //   image: "/images/trail-making.jpg",
  //   duration: 10,
  //   difficulty: "Adjustable",
  //   cognitiveAreas: ["Processing Speed", "Visual Scanning", "Sequencing"],
  //   materials: ["None - Interactive game"],
  //   steps: [],
  //   benefits: ["Improves visual scanning", "Enhances cognitive flexibility", "Maintains sequencing abilities"],
  //   tips: [
  //     "Scan the entire area before starting",
  //     "Maintain focus throughout the task",
  //     "Practice with different patterns",
  //   ],
  //   gameType: "processing-speed",
  //   gameUrl: "/puzzles/trail-making",
  // },
  // {
  //   id: "chess",
  //   title: "Chess",
  //   description: "Strategic board game that exercises planning and foresight.",
  //   image: "/board-games/chess.jpg",
  //   duration: 30,
  //   difficulty: "Medium to Hard",
  //   cognitiveAreas: ["Strategy", "Planning", "Problem Solving"],
  //   materials: ["None - Interactive game"],
  //   steps: [],
  //   benefits: ["Improves strategic thinking", "Enhances planning abilities", "Develops pattern recognition"],
  //   tips: ["Learn the basic moves of each piece", "Think several moves ahead", "Practice different opening strategies"],
  //   gameType: "board-game",
  //   gameUrl: "/board-games/chess",
  // },
  // {
  //   id: "checkers",
  //   title: "Checkers",
  //   description: "Classic board game of strategy and tactics.",
  //   image: "/board-games/checkers.jpg",
  //   duration: 20,
  //   difficulty: "Easy to Medium",
  //   cognitiveAreas: ["Strategy", "Planning", "Decision Making"],
  //   materials: ["None - Interactive game"],
  //   steps: [],
  //   benefits: ["Develops strategic thinking", "Improves decision-making", "Enhances concentration"],
  //   tips: ["Control the center of the board", "Plan multiple moves ahead", "Try to create double jumps"],
  //   gameType: "board-game",
  //   gameUrl: "/board-games/checkers",
  // },
  // {
  //   id: "brain-teasers",
  //   title: "Brain Teasers",
  //   description: "Challenging puzzles that require creative thinking and problem-solving.",
  //   image: "/images/cognitive/brain-teasers.jpg",
  //   duration: 20,
  //   difficulty: "Medium",
  //   cognitiveAreas: ["Problem Solving", "Creativity", "Logic"],
  //   materials: ["Paper", "Pencil"],
  //   steps: [
  //     "Choose a brain teaser from a book or website",
  //     "Read the problem carefully and identify the key information",
  //     "Consider different approaches to solving the problem",
  //     "Work through the solution step by step",
  //     "Check your answer and review the solution process",
  //   ],
  //   benefits: ["Enhances creative thinking", "Improves problem-solving skills", "Maintains cognitive flexibility"],
  //   tips: [
  //     "Don't rush - take time to understand the problem",
  //     "Try working backwards from the solution",
  //     "Draw diagrams to visualize complex problems",
  //   ],
  //   videoUrl: "https://www.youtube.com/watch?v=sHWQZQZSuW4",
  // },
  // {
  //   id: "language-learning",
  //   title: "Language Learning",
  //   description: "Learn new vocabulary and phrases in a foreign language.",
  //   image: "/images/cognitive/language-learning.jpg",
  //   duration: 30,
  //   difficulty: "Medium",
  //   cognitiveAreas: ["Language", "Memory", "Attention"],
  //   materials: ["Language learning app or book", "Notebook", "Pen"],
  //   steps: [
  //     "Choose a language you're interested in learning",
  //     "Start with basic vocabulary and common phrases",
  //     "Practice pronunciation by listening to native speakers",
  //     "Write down new words and phrases in a notebook",
  //     "Review and practice daily for best results",
  //   ],
  //   benefits: ["Creates new neural connections", "Improves memory and recall", "Delays cognitive decline"],
  //   tips: [
  //     "Focus on practical vocabulary you'll actually use",
  //     "Try to practice with a native speaker if possible",
  //     "Use spaced repetition techniques for better retention",
  //   ],
  //   videoUrl: "https://www.youtube.com/watch?v=3i1lNJPY-4Q",
  // },
  // ...assessmentActivities
]


export const cognitiveActivitiesPtPT: CognitiveActivity[] = [
  {
    id: "sudoku",
    title: "Sudoku",
    description: "Preenche a grelha com números de 1 a 9 sem repetir nas linhas, colunas ou caixas.",
    image: "/images/sudoku-game.jpg",
    duration: 20,
    difficulty: "Ajustável",
    cognitiveAreas: ["Lógica", "Resolução de Problemas", "Atenção"],
    materials: ["Nenhum - Jogo interativo"],
    steps: [],
    benefits: [
      "Melhora o raciocínio lógico",
      "Aumenta o reconhecimento de padrões",
      "Estimula a concentração"
    ],
    tips: [
      "Começa com puzzles mais fáceis e aumenta gradualmente a dificuldade",
      "Procura linhas, colunas ou caixas com mais números preenchidos",
      "Utiliza o processo de eliminação para descobrir os números possíveis"
    ],
    instructions: [
      "Preenche cada célula vazia com um número de 1 a 9",
      "Cada linha deve conter todos os números de 1 a 9 sem repetições",
      "Cada coluna deve conter todos os números de 1 a 9 sem repetições",
      "Cada caixa 3×3 deve conter todos os números de 1 a 9 sem repetições",
      "Usa o botão de dica se estiveres com dificuldades (aplica-se penalização na pontuação)",
      "Verifica as tuas respostas a qualquer momento (pequena penalização na pontuação)"
    ],
    gameType: "number-game",
    gameUrl: "/cognitive/sudoku"
  },
  {
    id: "word-search",
    title: "Sopa de Letras",
    description: "Encontra palavras escondidas numa grelha de letras.",
    image: "/images/word-search.png",
    duration: 15,
    difficulty: "Ajustável",
    cognitiveAreas: ["Processamento Visual", "Atenção", "Linguagem"],
    materials: ["Nenhum - Jogo interativo"],
    steps: [],
    benefits: [
      "Melhora a capacidade de varrimento visual",
      "Aumenta o reconhecimento de palavras",
      "Mantém o vocabulário"
    ],
    tips: [
      "Procura a primeira letra de cada palavra",
      "As palavras podem estar na horizontal, vertical ou diagonal",
      "Faz pausas se os teus olhos estiverem cansados"
    ],
    instructions: [
      "Encontra todas as palavras escondidas na grelha",
      "As palavras podem estar na horizontal, vertical ou diagonal",
      "Clica e arrasta da primeira até à última letra de uma palavra",
      "As palavras encontradas serão riscadas da lista",
      "Completa o activity o mais rápido possível para uma pontuação mais alta"
    ],
    gameType: "word-activity",
    gameUrl: "/puzzles/word-search"
  },
  {
    id: "crossword",
    title: "Palavras Cruzadas",
    description: "Preenche as palavras com base nas pistas numa grelha.",
    image: "/images/crossword.jpg",
    duration: 30,
    difficulty: "Ajustável",
    cognitiveAreas: ["Linguagem", "Memória", "Resolução de Problemas"],
    materials: ["Nenhum - Jogo interativo"],
    steps: [],
    benefits: [
      "Expande o vocabulário",
      "Fortalece a memória de palavras",
      "Melhora as capacidades de raciocínio"
    ],
    tips: [
      "Começa pelas palavras mais curtas",
      "Preenche primeiro as respostas de que tens certeza",
      "Usa lápis se estiveres a jogar em papel para facilitar correções"
    ],
    instructions: [
      "Preenche as palavras cruzadas usando as pistas fornecidas",
      "Clica numa célula para a selecionar e escreve uma letra",
      "Usa as setas do teclado para navegar entre células",
      "Carrega em Tab para passar para a próxima pista",
      "As palavras completas serão destacadas na lista de pistas",
      "Usa o botão Verificar para confirmar as respostas (pequena penalização na pontuação)"
    ],
    gameType: "word-activity",
    gameUrl: "/puzzles/crossword"
  },
  {
    id: "word-scramble",
    title: "Palavras Baralhadas",
    description: "Desembaralha letras para formar palavras.",
    image: "/images/word-scramble.jpg",
    duration: 15,
    difficulty: "Ajustável",
    cognitiveAreas: ["Linguagem", "Resolução de Problemas"],
    materials: ["Nenhum - Jogo interativo"],
    steps: [],
    benefits: [
      "Melhora o reconhecimento de palavras",
      "Aumenta a capacidade de resolver problemas",
      "Mantém as habilidades linguísticas"
    ],
    tips: [
      "Procura padrões comuns de letras",
      "Tenta identificar prefixos ou sufixos",
      "Reorganiza as letras mentalmente ou fisicamente"
    ],
    instructions: [
      "Reorganiza as letras embaralhadas para formar uma palavra válida",
      "Escreve a tua resposta no campo de texto ou arrasta as letras",
      "Usa o botão de dica se estiveres com dificuldades (há penalização na pontuação)",
      "Cada palavra tem uma dica de categoria para te ajudar",
      "Resolve todas as palavras o mais rápido possível para obteres uma pontuação mais alta",
    ],
    gameType: "word-activity",
    gameUrl: "/puzzles/word-scramble"
  },
  // {
  //   id: "memory-game",
  //   title: "Jogo da Memória",
  //   description: "Combina pares de cartas para testar a tua memória.",
  //   image: "/images/memory-card-game.jpg",
  //   duration: 10,
  //   difficulty: "Ajustável",
  //   cognitiveAreas: ["Memória", "Atenção", "Processamento Visual"],
  //   materials: ["Nenhum - Jogo interativo"],
  //   steps: [],
  //   benefits: [
  //     "Melhora a memória de curto prazo",
  //     "Aumenta a concentração",
  //     "Desenvolve o reconhecimento visual"
  //   ],
  //   tips: [
  //     "Tenta lembrar a posição de cada carta",
  //     "Concentra-te em alguns pares de cada vez",
  //     "Cria associações mentais para memorizar as localizações"
  //   ],
  //   instructions: [
  //     "Memoriza a sequência de números apresentada no ecrã",
  //     "Após a fase de memorização, recorda os números na ordem correta",
  //     "Clica nos botões ou usa o teclado para inserir a sequência",
  //     "Cada nível aumenta o comprimento da sequência",
  //     "Níveis de dificuldade mais altos dão menos tempo para memorizar",
  //     "O jogo termina se inserires um número errado"
  //   ],
  //   gameType: "memory",
  //   gameUrl: "/puzzles/memory-game"
  // },
  // {
  //   id: "number-memory",
  //   title: "Memória Numérica",
  //   description: "Recorda e repete sequências de números pela ordem correta.",
  //   image: "/images/number-memory.jpg",
  //   duration: 10,
  //   difficulty: "Ajustável",
  //   cognitiveAreas: ["Memória", "Atenção", "Sequenciação"],
  //   materials: ["Nenhum - Jogo interativo"],
  //   steps: [],
  //   benefits: [
  //     "Fortalece a memória de curto prazo",
  //     "Melhora a recordação de números",
  //     "Aumenta a capacidade de concentração"
  //   ],
  //   tips: [
  //     "Tenta agrupar os números",
  //     "Cria padrões ou ritmos com os números",
  //     "Pratica regularmente para observar melhorias"
  //   ],
  //   instructions: [
  //     "Memoriza a sequência de números apresentada no ecrã",
  //     "Após a fase de memorização, recorda os números pela ordem correta",
  //     "Clica nos botões numéricos ou usa o teclado para inserir a sequência",
  //     "Cada nível aumenta o comprimento da sequência",
  //     "Níveis de dificuldade mais altos dão menos tempo para memorizar",
  //     "O jogo termina se inserires um número errado"
  //   ],
  //   gameType: "number-game",
  //   gameUrl: "/puzzles/number-games/number-memory"
  // },
  {
    id: "math-challenge",
    title: "Desafio de Matemática",
    description: "Resolve problemas aritméticos com dificuldade crescente.",
    image: "/images/math-challenge.jpg",
    duration: 15,
    difficulty: "Ajustável",
    cognitiveAreas: ["Cálculo", "Resolução de Problemas", "Velocidade de Processamento"],
    materials: ["Nenhum - Jogo interativo"],
    steps: [],
    benefits: [
      "Mantém as competências de cálculo",
      "Melhora o cálculo mental",
      "Mantém a mente ativa"
    ],
    tips: [
      "Começa com problemas mais fáceis",
      "Pratica cálculo mental diariamente",
      "Divide problemas complexos em etapas simples"
    ],
    instructions: [
      "Resolve o maior número possível de problemas matemáticos antes que o tempo acabe",
      "Escreve a tua resposta no campo e carrega em Enter ou clica em Submeter",
      "Os problemas tornam-se progressivamente mais difíceis consoante o nível de dificuldade",
      "Ganha pontos por cada resposta correta, com bónus pela rapidez",
      "Níveis mais difíceis dão mais pontos, mas também problemas mais exigentes",
      "Tenta bater o teu recorde em cada tentativa!"
    ],
    gameType: "number-game",
    gameUrl: "/cognitive/math-challenge"
  },
  {
    id: "number-patterns",
    title: "Padrões Numéricos",
    description: "Identifica o próximo número em sequências e padrões lógicos.",
    image: "/images/number-patterns.png",
    duration: 15,
    difficulty: "Ajustável",
    cognitiveAreas: ["Lógica", "Reconhecimento de Padrões", "Resolução de Problemas"],
    materials: ["Nenhum - Jogo interativo"],
    steps: [],
    benefits: [
      "Aumenta o raciocínio lógico",
      "Melhora o reconhecimento de padrões",
      "Desenvolve o pensamento analítico"
    ],
    tips: [
      "Procura operações simples primeiro (adição, subtração)",
      "Considera múltiplas operações em sequência",
      "Pratica com diferentes tipos de padrões"
    ],
    instructions: [
      "Estuda a sequência de números para identificar o padrão",
      "Insere o número que deveria vir a seguir",
      "Usa as dicas se estiveres com dificuldades (há penalização na pontuação)",
      "Os padrões podem envolver adição, subtração, multiplicação ou outras operações",
      "Níveis mais difíceis têm padrões mais complexos",
      "Tenta resolver rapidamente para ganhar bónus de tempo"
    ],
    gameType: "number-game",
    gameUrl: "/puzzles/number-games/number-patterns"
  },
  // {
  //   id: "quick-tap",
  //   title: "Toque Rápido",
  //   description: "Testa o teu tempo de reação ao responder a estímulos visuais.",
  //   image: "/images/quick-tap.jpg",
  //   duration: 5,
  //   difficulty: "Ajustável",
  //   cognitiveAreas: ["Velocidade de Processamento", "Atenção", "Processamento Visual"],
  //   materials: ["Nenhum - Jogo interativo"],
  //   steps: [],
  //   benefits: ["Melhora o tempo de reação", "Aumenta a atenção visual", "Mantém a coordenação motora"],
  //   tips: [
  //     "Concentra-te no centro do ecrã para reagires mais rapidamente.",
  //     "Tenta antecipar o estímulo, mas não toques demasiado cedo.",
  //     "Presta muita atenção quando a regra muda.",
  //     "Quanto mais rápido reages aos alvos, maior será a tua pontuação.",
  //     "Se estiveres com dificuldades, experimenta primeiro um nível de dificuldade mais fácil.",
  //   ],
  //   instructions: [
  //     "Toca/clica quando vires o estímulo alvo que corresponde à regra atual.",
  //     "A regra indica a combinação de cor e forma que deves tocar (por exemplo, 'círculo vermelho').",
  //     "A regra muda a cada 5 rondas, por isso mantém-te atento!",
  //     "Não toques em estímulos que não sejam alvo ou perdes uma vida.",
  //     "O jogo termina quando ficas sem vidas.",
  //   ],
  //   gameType: "processing-speed",
  //   gameUrl: "/puzzles/quick-tap",
  // }
  // ...assessmentActivities
]

export const cognitiveActivitiesPtBR: CognitiveActivity[] = [
  {
    id: "sudoku",
    title: "Sudoku",
    description: "Preencha a grade com números de 1 a 9 sem repetir nas linhas, colunas ou blocos.",
    image: "/images/sudoku-game.jpg",
    duration: 20,
    difficulty: "Ajustável",
    cognitiveAreas: ["Lógica", "Resolução de Problemas", "Atenção"],
    materials: ["Nenhum - Jogo interativo"],
    steps: [],
    benefits: [
      "Melhora o raciocínio lógico",
      "Aprimora o reconhecimento de padrões",
      "Aumenta a concentração"
    ],
    tips: [
      "Comece com quebra-cabeças mais fáceis e aumente a dificuldade gradualmente",
      "Procure por linhas, colunas ou blocos com mais números preenchidos",
      "Use o processo de eliminação para determinar os números possíveis"
    ],
    instructions: [
      "Preencha cada célula vazia com um número de 1 a 9",
      "Cada linha deve conter todos os números de 1 a 9 sem repetição",
      "Cada coluna deve conter todos os números de 1 a 9 sem repetição",
      "Cada bloco 3×3 deve conter todos os números de 1 a 9 sem repetição",
      "Use o botão de dica se ficar preso (há penalização na pontuação)",
      "Verifique suas respostas a qualquer momento (pequena penalização na pontuação)"
    ],
    gameType: "number-game",
    gameUrl: "/cognitive/sudoku"
  },
  {
    id: "word-search",
    title: "Caça-palavras",
    description: "Encontre palavras escondidas em uma grade de letras.",
    image: "/images/word-search.png",
    duration: 15,
    difficulty: "Ajustável",
    cognitiveAreas: ["Processamento Visual", "Atenção", "Linguagem"],
    materials: ["Nenhum - Jogo interativo"],
    steps: [],
    benefits: [
      "Melhora a habilidade de escaneamento visual",
      "Aprimora o reconhecimento de palavras",
      "Mantém o vocabulário ativo"
    ],
    tips: [
      "Procure pela primeira letra de cada palavra",
      "As palavras podem estar na horizontal, vertical ou diagonal",
      "Descanse os olhos se estiverem cansados"
    ],
    instructions: [
      "Encontre todas as palavras escondidas na grade",
      "As palavras podem estar na horizontal, vertical ou diagonal",
      "Clique e arraste da primeira até a última letra da palavra",
      "As palavras encontradas serão riscadas da lista",
      "Complete o jogo o mais rápido possível para uma pontuação maior"
    ],
    gameType: "word-activity",
    gameUrl: "/puzzles/word-search"
  },
  {
    id: "crossword",
    title: "Palavras Cruzadas",
    description: "Preencha palavras com base nas dicas em uma grade.",
    image: "/images/crossword.jpg",
    duration: 30,
    difficulty: "Ajustável",
    cognitiveAreas: ["Linguagem", "Memória", "Resolução de Problemas"],
    materials: ["Nenhum - Jogo interativo"],
    steps: [],
    benefits: [
      "Expande o vocabulário",
      "Fortalece a memória de palavras",
      "Melhora o raciocínio lógico"
    ],
    tips: [
      "Comece pelas palavras mais curtas",
      "Preencha primeiro as que você tem certeza",
      "Use lápis se estiver jogando no papel para facilitar as correções"
    ],
    instructions: [
      "Preencha o jogo de palavras cruzadas usando as dicas fornecidas",
      "Clique em uma célula para selecioná-la e digite uma letra",
      "Use as teclas de seta para navegar entre as células",
      "Pressione Tab para ir para a próxima dica",
      "As palavras completas serão destacadas na lista de dicas",
      "Use o botão Verificar para conferir suas respostas (há uma pequena penalização)"
    ],
    gameType: "word-activity",
    gameUrl: "/puzzles/crossword"
  },
  {
    id: "word-scramble",
    title: "Palavras Embaralhadas",
    description: "Desembaralhe as letras para formar palavras.",
    image: "/images/word-scramble.jpg",
    duration: 15,
    difficulty: "Ajustável",
    cognitiveAreas: ["Linguagem", "Resolução de Problemas"],
    materials: ["Nenhum - Jogo interativo"],
    steps: [],
    benefits: [
      "Melhora o reconhecimento de palavras",
      "Aprimora a habilidade de resolução de problemas",
      "Mantém habilidades linguísticas"
    ],
    tips: [
      "Procure padrões comuns de letras",
      "Tente identificar prefixos ou sufixos",
      "Reorganize as letras mental ou fisicamente"
    ],
    instructions: [
      "Reorganize as letras embaralhadas para formar uma palavra válida",
      "Digite sua resposta no campo de texto ou arraste as letras",
      "Use o botão de dica se estiver com dificuldades (há penalização na pontuação)",
      "Cada palavra tem uma dica de categoria para te ajudar",
      "Resolva todas as palavras o mais rápido possível para obter uma pontuação mais alta",
    ],
    gameType: "word-activity",
    gameUrl: "/puzzles/word-scramble"
  },
  // {
  //   id: "memory-game",
  //   title: "Jogo da Memória",
  //   description: "Combine pares de cartas para testar sua memória.",
  //   image: "/images/memory-card-game.jpg",
  //   duration: 10,
  //   difficulty: "Ajustável",
  //   cognitiveAreas: ["Memória", "Atenção", "Processamento Visual"],
  //   materials: ["Nenhum - Jogo interativo"],
  //   steps: [],
  //   benefits: [
  //     "Melhora a memória de curto prazo",
  //     "Aumenta a concentração",
  //     "Desenvolve o reconhecimento visual"
  //   ],
  //   tips: [
  //     "Tente lembrar a posição de cada carta",
  //     "Concentre-se em alguns pares de cada vez",
  //     "Crie associações mentais para lembrar os locais das cartas"
  //   ],
  //   instructions: [
  //     "Memorize a sequência de números exibida na tela",
  //     "Após a fase de memorização, recorde os números na ordem correta",
  //     "Clique nos botões ou use o teclado para inserir a sequência",
  //     "Cada nível aumenta o comprimento da sequência",
  //     "Níveis mais difíceis dão menos tempo para memorizar",
  //     "O jogo termina se você digitar um número errado"
  //   ],
  //   gameType: "memory",
  //   gameUrl: "/puzzles/memory-game"
  // },
  // {
  //   id: "number-memory",
  //   title: "Memória Numérica",
  //   description: "Lembre-se e repita sequências de números na ordem correta.",
  //   image: "/images/number-memory.jpg",
  //   duration: 10,
  //   difficulty: "Ajustável",
  //   cognitiveAreas: ["Memória", "Atenção", "Sequenciamento"],
  //   materials: ["Nenhum - Jogo interativo"],
  //   steps: [],
  //   benefits: [
  //     "Fortalece a memória de curto prazo",
  //     "Melhora a lembrança de números",
  //     "Aumenta o foco e a atenção"
  //   ],
  //   tips: [
  //     "Tente agrupar os números em blocos",
  //     "Crie padrões ou ritmos com os números",
  //     "Pratique com frequência para melhorar"
  //   ],
  //   instructions: [
  //     "Memorize a sequência de números exibida na tela",
  //     "Após a fase de memorização, repita os números na ordem correta",
  //     "Clique nos botões numéricos ou use o teclado para digitar a sequência",
  //     "Cada nível aumenta o tamanho da sequência",
  //     "Níveis mais difíceis oferecem menos tempo para memorizar",
  //     "O jogo termina se você digitar um número errado"
  //   ],
  //   gameType: "number-game",
  //   gameUrl: "/puzzles/number-games/number-memory"
  // },
  {
    id: "math-challenge",
    title: "Desafio de Matemática",
    description: "Resolva problemas aritméticos com dificuldade crescente.",
    image: "/images/math-challenge.jpg",
    duration: 15,
    difficulty: "Ajustável",
    cognitiveAreas: ["Cálculo", "Resolução de Problemas", "Velocidade de Processamento"],
    materials: ["Nenhum - Jogo interativo"],
    steps: [],
    benefits: [
      "Mantém as habilidades de cálculo",
      "Melhora o cálculo mental",
      "Mantém a mente ativa e afiada"
    ],
    tips: [
      "Comece com problemas mais simples",
      "Pratique cálculo mental todos os dias",
      "Divida problemas complexos em etapas menores"
    ],
    instructions: [
      "Resolva o maior número possível de problemas matemáticos antes que o tempo acabe",
      "Digite sua resposta no campo e pressione Enter ou clique em Enviar",
      "Os problemas ficam mais difíceis conforme o nível aumenta",
      "Ganhe pontos por cada resposta correta, com bônus por velocidade",
      "Níveis mais difíceis rendem mais pontos, mas têm problemas mais desafiadores",
      "Tente bater seu recorde a cada tentativa!"
    ],
    gameType: "number-game",
    gameUrl: "/cognitive/math-challenge"
  },
  {
    id: "number-patterns",
    title: "Padrões Numéricos",
    description: "Identifique o próximo número em sequências e padrões lógicos.",
    image: "/images/number-patterns.png",
    duration: 15,
    difficulty: "Ajustável",
    cognitiveAreas: ["Lógica", "Reconhecimento de Padrões", "Resolução de Problemas"],
    materials: ["Nenhum - Jogo interativo"],
    steps: [],
    benefits: [
      "Aprimora o raciocínio lógico",
      "Melhora o reconhecimento de padrões",
      "Desenvolve o pensamento analítico"
    ],
    tips: [
      "Comece procurando operações simples (adição, subtração)",
      "Considere múltiplas operações em sequência",
      "Pratique com diferentes tipos de padrões"
    ],
    instructions: [
      "Observe a sequência de números para identificar o padrão",
      "Digite o número que deve vir a seguir",
      "Use dicas se estiver com dificuldades (penalização na pontuação)",
      "Os padrões podem envolver adição, subtração, multiplicação ou outras operações",
      "Níveis mais difíceis têm padrões mais complexos",
      "Resolva rapidamente para ganhar pontos bônus de tempo"
    ],
    gameType: "number-game",
    gameUrl: "/puzzles/number-games/number-patterns"
  },
  // {
  //   id: "quick-tap",
  //   title: "Toque Rápido",
  //   description: "Teste seu tempo de reação ao responder a estímulos visuais.",
  //   image: "/images/quick-tap.jpg",
  //   duration: 5,
  //   difficulty: "Ajustável",
  //   cognitiveAreas: ["Velocidade de Processamento", "Atenção", "Processamento Visual"],
  //   materials: ["Nenhum - Jogo interativo"],
  //   steps: [],
  //   benefits: ["Melhora o tempo de reação", "Aumenta a atenção visual", "Mantém a coordenação motora"],
  //   tips: [
  //     "Foque no centro da tela para reagir mais rápido.",
  //     "Tente antecipar o estímulo, mas não toque cedo demais.",
  //     "Preste bastante atenção quando a regra mudar.",
  //     "Quanto mais rápido você reagir aos alvos, maior será sua pontuação.",
  //     "Se estiver com dificuldades, tente um nível de dificuldade mais fácil primeiro.",
  //   ],
  //   instructions: [
  //     "Toque/clique quando vir o estímulo alvo que corresponde à regra atual.",
  //     "A regra informa qual combinação de cor e forma você deve tocar (ex: 'círculo vermelho').",
  //     "A regra muda a cada 5 rodadas, então fique atento!",
  //     "Não toque em estímulos que não sejam alvo ou você perderá uma vida.",
  //     "O jogo termina quando você ficar sem vidas.",
  //   ],
  //   gameType: "processing-speed",
  //   gameUrl: "/puzzles/quick-tap",
  // }
  // ...assessmentActivities
]
