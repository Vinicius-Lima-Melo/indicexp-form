// src/app/models/questions.data.ts

export type QuestionType = 'text' | 'opts';

export interface Question {
  id: string;
  question: string;      // pode conter HTML com spans coloridos
  type: QuestionType;
  placeholder?: string;
  options?: string[];
}
export const QUESTIONS: Question[] = [
  { id: 'nome', question: 'Olá! 👋 Sou a assistente da <strong class="highlight">IndiceXP</strong> e vou conduzir sua avaliação de performance empresarial. Para começarmos, qual é o seu <span class="highlight">nome completo</span>?', type: 'text', placeholder: 'Digite seu nome completo', },
  { id: 'empresa', question: 'Qual é o <span class="highlight">nome da empresa</span> que será avaliada?', type: 'text', placeholder: 'Nome da empresa', },
  {
    id: '1',
    question: 'Sua empresa possui metas definidas?',
    type: 'opts',
    options: [
      'Não',
      'Sim',
      'Sim mas não acompanha',
      'Sim e acompanha',
    ],
  },
  {
    id: '2',
    question: 'Você acompanha os resultados da empresa?',
    type: 'opts',
    options: [
      'Não acompanha',
      'Às vezes',
      'Mensalmente',
      'Semanalmente',
    ],
  },
  {
    id: '3',
    question: 'Existe planejamento mensal?',
    type: 'opts',
    options: [
      'Não',
      'Informal',
      'Parcial',
      'Estruturada',
    ],
  },
  {
    id: '4',
    question: 'Você toma decisões com base em dados?',
    type: 'opts',
    options: [
      'Não',
      'Pouco',
      'Frequentemente',
      'Sempre',
    ],
  },
  {
    id: '5',
    question: 'Sua empresa tem organização interna clara?',
    type: 'opts',
    options: [
      'Não',
      'Pouco',
      'Médio',
      'Total',
    ],
  },

  {
    id: '6',
    question: 'Existe um processo de vendas definido?',
    type: 'opts',
    options: [
      'Não',
      'Parcial',
      'Estruturado',
      'Otimizado',
    ],
  },
  {
    id: '7',
    question: 'Você sabe a taxa de conversão da sua empresa?',
    type: 'opts',
    options: [
      'Não',
      'Aproximado',
      'Sim',
      'Acompanha',
    ],
  },
  {
    id: '8',
    question: 'Sua empresa gera leads constantemente?',
    type: 'opts',
    options: [
      'Não',
      'Raramente',
      'Sim',
      'Escalável',
    ],
  },
  {
    id: '9',
    question: 'Existe um script de vendas?',
    type: 'opts',
    options: [
      'Não',
      'Básico',
      'Estruturado',
      'Testado e otimizado',
    ],
  },
  {
    id: '10',
    question: 'Você acompanha o desempenho comercial?',
    type: 'opts',
    options: [
      'Não',
      'Às vezes',
      'Mensalmente',
      'Semanalmente',
    ],
  },

  {
    id: '11',
    question: 'Você controla o fluxo de caixa?',
    type: 'opts',
    options: [
      'Não',
      'Parcial',
      'Sim',
      'Detalhado',
    ],
  },
  {
    id: '12',
    question: 'Você sabe exatamente qual é o lucro e margem do negócio?',
    type: 'opts',
    options: [
      'Não',
      'Aproximado',
      'Sim',
      'Em tempo real',
    ],
  },
  {
    id: '13',
    question: 'Existe controle de custos?',
    type: 'opts',
    options: [
      'Não',
      'Parcial',
      'Sim',
      'Otimizado',
    ],
  },
  {
    id: '14',
    question: 'Você separa finanças pessoais da empresa?',
    type: 'opts',
    options: [
      'Não',
      'Parcial',
      'Sim',
      'Totalmente',
    ],
  },

  {
    id: '15',
    question: 'Existem processos padronizados?',
    type: 'opts',
    options: [
      'Não',
      'Pouco',
      'Sim',
      'Muito bem',
    ],
  },
  {
    id: '16',
    question: 'Sua equipe segue padrões?',
    type: 'opts',
    options: [
      'Não',
      'Às vezes',
      'Sim',
      'Com consistência',
    ],
  },
  {
    id: '17',
    question: 'Há controle de produtividade?',
    type: 'opts',
    options: [
      'Não',
      'Básico',
      'Sim',
      'Otimizado',
    ],
  },
  {
    id: '18',
    question: 'Você mede eficiência operacional?',
    type: 'opts',
    options: [
      'Não',
      'Pouco',
      'Sim',
      'Sempre',
    ],
  },
  {
    id: '19',
    question: 'Existe organização nas entregas?',
    type: 'opts',
    options: [
      'Não',
      'Irregular',
      'Boa',
      'Excelente',
    ],
  },

  {
    id: '20',
    question: 'Sua empresa investe em marketing?',
    type: 'opts',
    options: [
      'Não',
      'Pouco',
      'Sim',
      'Estratégico',
    ],
  },
  {
    id: '21',
    question: 'Existe estratégia de crescimento?',
    type: 'opts',
    options: [
      'Não',
      'Informal',
      'Sim',
      'Estruturada',
    ],
  },
  {
    id: '22',
    question: 'Seu posicionamento é claro?',
    type: 'opts',
    options: [
      'Não',
      'Confuso',
      'Claro',
      'Forte',
    ],
  },
  {
    id: '23',
    question: 'Você busca novos clientes constantemente?',
    type: 'opts',
    options: [
      'Não',
      'Às vezes',
      'Sim',
      'Estruturada',
    ],
  },
  {
    id: '24',
    question: 'Existe planejamento de expansão?',
    type: 'opts',
    options: [
      'Não',
      'Ideia',
      'Sim',
      'Estruturada',
    ],
  },
  { id: 'telefone', question: 'Ótimo! Agora preciso do seu <span class="highlight">telefone</span> com DDD para contato.', type: 'text', placeholder: 'Ex: (11) 99999-9999', },
  { id: 'email', question: 'Qual é o seu <span class="highlight">e-mail</span> para receber o relatório de performance?', type: 'text', placeholder: 'seu@email.com', },
];

export const RESPONSES_WITH_POINTS = [
  { text: 'Não', points: 0 },
  { text: 'Sim', points: 1 },
  { text: 'Sim mas não acompanha', points: 2 },
  { text: 'Sim e acompanha', points: 4 },

  { text: 'Não acompanha', points: 0 },
  { text: 'Às vezes', points: 1 },
  { text: 'Mensalmente', points: 2 },
  { text: 'Semanalmente', points: 4 },

  { text: 'Informal', points: 1 },
  { text: 'Parcial', points: 2 },
  { text: 'Estruturada', points: 4 },

  { text: 'Pouco', points: 1 },
  { text: 'Frequentemente', points: 2 },
  { text: 'Sempre', points: 4 },

  { text: 'Médio', points: 2 },
  { text: 'Total', points: 4 },

  { text: 'Estruturado', points: 2 },
  { text: 'Otimizado', points: 4 },

  { text: 'Aproximado', points: 1 },
  { text: 'Acompanha', points: 4 },

  { text: 'Raramente', points: 1 },
  { text: 'Escalável', points: 4 },

  { text: 'Básico', points: 1 },
  { text: 'Testado e otimizado', points: 4 },

  { text: 'Detalhado', points: 4 },

  { text: 'Em tempo real', points: 4 },

  { text: 'Totalmente', points: 4 },

  { text: 'Muito bem', points: 4 },

  { text: 'Com consistência', points: 4 },

  { text: 'Irregular', points: 1 },
  { text: 'Boa', points: 2 },
  { text: 'Excelente', points: 4 },

  { text: 'Estratégico', points: 4 },

  { text: 'Confuso', points: 1 },
  { text: 'Claro', points: 2 },
  { text: 'Forte', points: 4 },

  { text: 'Ideia', points: 1 },
];
