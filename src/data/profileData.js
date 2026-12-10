export const PROFILE = {
  nome: 'Lucas Correa',
  cidade: 'São Paulo, SP',
  classe: 'Dev em formação',
  apresentacao:
    'Dev em formação, focado em IA generativa e engenharia de prompt, com base em IoT e redes.',
  objetivo:
    'Busco minha primeira oportunidade em tecnologia (inclusive como jovem aprendiz), atuando em desenvolvimento ou engenharia de prompt.',
  email: 'lucas.c44044@gmail.com',
  githubUrl: 'https://github.com/lucasc4404-afk/',
  githubUsername: 'lucasc4404-afk',
  linkedinUrl: 'https://www.linkedin.com/in/lucas-correa-628727345/',
  competencias: [
    'Comunicação',
    'Atendimento ao cliente',
    'Organização',
    'Trabalho em equipe',
    'Proatividade',
    'Agilidade',
  ],
};

export const CONSOLE_QUESTIONS = [
  {
    id: 'quem',
    label: 'Quem é o Lucas?',
    answer:
      'Lucas Correa, de São Paulo (SP). Dev em formação buscando a primeira oportunidade em tecnologia — inclusive como jovem aprendiz — como desenvolvedor ou engenheiro de prompt.',
  },
  {
    id: 'estuda',
    label: 'O que ele estuda?',
    answer:
      'Cursa o 3º ano do ensino médio no Colégio Oliveira Guimarães, fez Técnico em IoT no Senac Nações Unidas e soma cursos em IA generativa, aplicações com Google Antigravity, redes e defesa cibernética.',
  },
  {
    id: 'trabalhou',
    label: 'Já trabalhou?',
    answer:
      'Sim! Atua desde fev/2026 como recreador infantil na ZapZup Recreação, já foi garçom no Kuto Restaurante e no Cantinho do Pastel, garçom freelancer no Mundo Animal e também trabalhou como feirante.',
  },
  {
    id: 'chamar',
    label: 'Por que chamar?',
    answer:
      'Une base técnica atual em IA generativa, IoT e redes com prática real de atendimento ao público, comunicação clara, agilidade, organização, proatividade e trabalho em equipe.',
  },
];

export const FOCUS_PILLARS = [
  {
    id: 'ia-prompts',
    icon: 'aiBot',
    badge: 'CORE 01',
    titulo: 'IA Generativa e Prompts',
    descricao:
      'Desenvolvimento e engenharia de prompt com foco em aplicações práticas usando inteligência artificial generativa e Google Antigravity.',
    tags: ['IA Generativa', 'Engenharia de Prompt', 'Aplicações IA'],
  },
  {
    id: 'iot-redes',
    icon: 'iotSensor',
    badge: 'CORE 02',
    titulo: 'IoT e Redes',
    descricao:
      'Formação técnica em Internet das Coisas (IoT), conceitos de redes, defesa de redes e gerenciamento de ameaças cibernéticas.',
    tags: ['Técnico em IoT', 'Redes', 'Segurança de Redes'],
  },
  {
    id: 'pessoas',
    icon: 'headset',
    badge: 'CORE 03',
    titulo: 'Trabalho com Pessoas',
    descricao:
      'Experiência prática lidando diretamente com clientes, público e equipes em ambientes dinâmicos que exigem agilidade e clareza.',
    tags: ['Comunicação', 'Trabalho em equipe', 'Proatividade'],
  },
];

export const WORK_EXPERIENCE = [
  {
    id: 'zapzup',
    cargo: 'Recreador infantil',
    empresa: 'ZapZup Recreação',
    periodo: 'fev/2026 até hoje',
    atual: true,
    icon: 'gamepad',
  },
  {
    id: 'kuto',
    cargo: 'Garçom',
    empresa: 'Kuto Restaurante',
    periodo: 'set/2024 a fev/2025',
    atual: false,
    icon: 'headset',
  },
  {
    id: 'pastel',
    cargo: 'Garçom',
    empresa: 'Cantinho do Pastel',
    periodo: 'jul/2022 a fev/2023',
    atual: false,
    icon: 'cursor',
  },
  {
    id: 'feirante',
    cargo: 'Feirante',
    empresa: '',
    periodo: 'jan/2022 a jul/2023',
    atual: false,
    icon: 'folder',
  },
  {
    id: 'mundo-animal',
    cargo: 'Garçom freelancer',
    empresa: 'Mundo Animal',
    periodo: '',
    atual: false,
    icon: 'promptBubble',
  },
];

export const EDUCATION_STEPS = [
  {
    id: 'em-1',
    etapa: 'FASE 01',
    titulo: '1º ano do Ensino Médio',
    instituicao: 'Colégio Oliveira Guimarães',
    detalhe: 'Formação geral do ensino médio.',
    status: 'Concluído',
    icon: 'folder',
  },
  {
    id: 'em-2',
    etapa: 'FASE 02',
    titulo: '2º ano do Ensino Médio',
    instituicao: 'Senac Nações Unidas',
    detalhe: 'Técnico em IoT (Internet das Coisas).',
    status: 'Concluído',
    icon: 'chip',
  },
  {
    id: 'em-3',
    etapa: 'FASE 03',
    titulo: '3º ano do Ensino Médio',
    instituicao: 'Colégio Oliveira Guimarães',
    detalhe: 'Conclusão do ensino médio enquanto se especializa em IA generativa.',
    status: 'Cursando',
    icon: 'terminal',
  },
];

export const COURSE_GROUPS = [
  {
    id: 'senai',
    instituicao: 'Senai Suíço-Brasileiro',
    icon: 'aiBot',
    cursos: [
      {
        nome: 'Programação em Inteligência Artificial Generativa',
        periodo: 'out a nov/2026',
        sortKey: '2026-11',
      },
    ],
  },
  {
    id: 'senac',
    instituicao: 'Senac Nações Unidas',
    icon: 'router',
    cursos: [
      {
        nome: 'Introdução à IoT e à Transformação Digital',
        periodo: 'nov/2025',
        sortKey: '2025-11',
      },
      {
        nome: 'Gerenciamento de Ameaças Cibernéticas',
        periodo: 'set/2025',
        sortKey: '2025-09',
      },
      {
        nome: 'Conceitos Básicos de Redes',
        periodo: 'jun/2025',
        sortKey: '2025-06',
      },
    ],
  },
  {
    id: 'outros',
    instituicao: 'Outros cursos',
    icon: 'circuit',
    cursos: [
      {
        nome: 'Desenvolvimento de Aplicações com IA Generativa utilizando Google Antigravity',
        periodo: 'nov a dez/2026',
        sortKey: '2026-12',
      },
      {
        nome: 'Defesa de Redes',
        periodo: 'abr/2025',
        sortKey: '2025-04',
      },
      {
        nome: 'Recepcionista',
        periodo: 'jul a ago/2024',
        sortKey: '2024-08',
      },
      {
        nome: 'Auxiliar Administrativo',
        periodo: 'jun a ago/2024',
        sortKey: '2024-08',
      },
      {
        nome: 'Marketing Digital',
        periodo: 'abr/2023',
        sortKey: '2023-04',
      },
      {
        nome: 'Informática Básica, Excel e PowerPoint',
        periodo: 'nov/2022 a abr/2023',
        sortKey: '2023-04',
      },
    ],
  },
];

export const HERO_FLOATING_ICONS = [
  { name: 'aiBot', label: 'IA Generativa', x: '2%', y: '12%', depth: 18 },
  { name: 'promptBubble', label: 'Prompt', x: '80%', y: '10%', depth: 26 },
  { name: 'chip', label: 'IoT', x: '0%', y: '44%', depth: 22 },
  { name: 'shield', label: 'Segurança', x: '84%', y: '42%', depth: 16 },
  { name: 'terminal', label: 'Terminal', x: '3%', y: '76%', depth: 24 },
  { name: 'gitBranch', label: 'Git', x: '80%', y: '74%', depth: 20 },
  { name: 'wifi', label: 'Redes', x: '16%', y: '0%', depth: 14 },
  { name: 'braces', label: 'Código', x: '68%', y: '2%', depth: 22 },
];
