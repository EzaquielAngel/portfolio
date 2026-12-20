// Fonte única dos dados exibidos na página inicial (projetos e biblioteca de conhecimento).
// Para adicionar um projeto ou uma tecnologia, edite apenas este arquivo.

// --- PROJETOS (CONQUISTAS) ---
export const projects = [
  {
    title: "European Nights - Ultimate Career Edition",
    category: "Simulador de Partidas • Full-Stack • MySQL",
    problem: "Gargalo na simulação lógica em tempo real e persistência de dados de elencos europeus.",
    description: "Simulador avançado de partidas de futebol com gestão tática, simulação ao vivo (90'+VAR+Subs), seleção de clubes europeus e persistência em MySQL.",
    techs: ["JavaScript", "Node.js", "MySQL", "HTML5", "CSS3", "Engine Tática"],
    link: "projeto-futebol.html"
  },
  {
    title: "Sistema de Controle de Estoque para Restaurante (Cozinha Japonesa)",
    category: "Full-Stack • Banco de Dados • Node.js",
    problem: "Alto índice de desperdício de insumos nobres e desatualização de inventário durante o expediente.",
    description: "Desenvolvido do zero para resolver gargalos operacionais em gastronomia, integrando fichas técnicas e controle transacional de insumos.",
    techs: ["Node.js", "Express", "MySQL", "JavaScript", "HTML5", "CSS3"],
    link: "projeto-cozinha.html"
  },
  {
    title: "Jogo 2D Interativo (Metroid)",
    category: "Lógica Avançada • Game Dev • GameMaker",
    problem: "Necessidade de estruturar física vetorial estável, tratamento de gravidade e máquina de estados sem travamentos.",
    description: "Framework de plataforma 2D com máquina de estados finitos, tratamento de gravidade por frame e gestão síncrona de HUD.",
    techs: ["GameMaker Language (GML)", "Lógica de Programação", "Física 2D"],
    link: "projeto-metroide.html"
  }
];

// --- BIBLIOTECA DE CONHECIMENTO ---
// status: "active" (domínio prático) | "course" (curso ou faculdade) | "learning" (em estudo)
export const knowledgeLibrary = [
  {
    id: "javascript",
    name: "JavaScript (ES6+)",
    category: "Domínio Prático",
    status: "active",
    icon: "⚡",
    learned: "Manipulação avançada do DOM, assincronismo (Promises, Async/Await), consumo de APIs REST e criação de interfaces responsivas.",
    appliedIn: "Desenvolvimento de motores de simulação, lógica de front-end e interatividade tática.",
    project: "European Nights & Sistema de Cozinha",
    origin: "Aplicado diretamente em projetos Full-Stack reais."
  },
  {
    id: "nodejs",
    name: "Node.js & Express",
    category: "Domínio Prático",
    status: "active",
    icon: "🛠️",
    learned: "Construção de servidores web, roteamento modular, manipulação de requisições HTTP e conexão persistente com bancos de dados.",
    appliedIn: "Arquitetura back-end para gerenciamento de estoque e simulações de partidas.",
    project: "Sistema de Controle de Estoque & European Nights",
    origin: "Aplicado diretamente em projetos Full-Stack reais."
  },
  {
    id: "mysql",
    name: "MySQL & SQL",
    category: "Domínio Prático",
    status: "active",
    icon: "🗄️",
    learned: "Modelagem relacional conceitual e lógica (DER/MER), normalização de tabelas, chaves estrangeiras e queries complexas DDL/DML.",
    appliedIn: "Estruturação de dados relacionais para cozinhas profissionais e ligas de futebol.",
    project: "Sistema de Controle de Estoque para Restaurante",
    origin: "Aplicado diretamente em projetos Full-Stack reais."
  },
  {
    id: "gamemaker",
    name: "GameMaker & GML",
    category: "Domínio Prático",
    status: "active",
    icon: "🎮",
    learned: "Máquina de estados finitos (FSM), tratamento de física vetorial por frame, gestão de colisões e sincronização síncrona de HUD.",
    appliedIn: "Desenvolvimento de mecânicas de plataforma 2D e controle de inputs em tempo real.",
    project: "Jogo 2D Interativo (Metroid)",
    origin: "Aplicado em projeto de desenvolvimento de jogos."
  },
  {
    id: "htmlcss",
    name: "HTML5 & CSS3",
    category: "Domínio Prático",
    status: "active",
    icon: "🎨",
    learned: "Semântica web avançada, Flexbox, Grid Layout, variáveis CSS customizadas e design responsivo (Mobile First).",
    appliedIn: "Estilização de interfaces temáticas, painéis de controle e estruturação de layouts.",
    project: "Todo o ecossistema do Portfólio e Aplicações Web",
    origin: "Aplicado diretamente em projetos Full-Stack reais."
  },
  {
    id: "python",
    name: "Python & Lógica",
    category: "Em Aprofundamento (Curso Online)",
    status: "course",
    icon: "🐍",
    learned: "Sintaxe limpa, estruturas condicionais e de repetição, manipulação de listas/dicionários e automação de scripts.",
    appliedIn: "Resolução de desafios lógicos e complementação da base acadêmica em Engenharia da Computação.",
    project: "Estudos práticos via curso online especializado",
    origin: "Em desenvolvimento ativo por meio de capacitação online."
  },
  {
    id: "c-lang",
    name: "Linguagem C",
    category: "Em Aprofundamento (Faculdade)",
    status: "course",
    icon: "⚙️",
    learned: "Fundamentos de programação de baixo nível, ponteiros, alocação dinâmica de memória e estruturação de dados.",
    appliedIn: "Desenvolvimento de algoritmos estruturados e base lógica na Uningá.",
    project: "Laboratórios acadêmicos de Engenharia",
    origin: "Matriz curricular de Engenharia da Computação."
  },
  {
    id: "gitgithub",
    name: "Git & GitHub",
    category: "Domínio Prático",
    status: "active",
    icon: "🌿",
    learned: "Controle de versão distribuído, criação de branches, commits semânticos, resolução de conflitos e deploy contínuo (GitHub Pages).",
    appliedIn: "Versionamento de todo o código-fonte e publicação de projetos na web.",
    project: "Repositórios Oficiais do Portfólio",
    origin: "Utilizado diariamente no fluxo de desenvolvimento."
  }
];
