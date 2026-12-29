// Cenários do simulador: perguntas reais com dica de estrutura para responder.
export const scenarios = [
  {
    id: "entrevista",
    title: "Entrevista de emprego",
    description: "Perguntas clássicas de seleção, com estrutura STAR nas respostas.",
    structure: "Use o STAR: Situação, Tarefa, Ação e Resultado — com números quando der.",
    questions: [
      "Me fale um pouco sobre você.",
      "Por que você quer trabalhar aqui?",
      "Qual é o seu maior ponto forte? Dê um exemplo.",
      "Qual é um ponto que você está melhorando?",
      "Me conte um desafio que você superou no trabalho.",
      "Onde você se vê daqui a três anos?",
      "Por que devemos contratar você?",
    ],
  },
  {
    id: "reuniao",
    title: "Reunião e defesa de ideia",
    description: "Defenda propostas e responda a objeções sem travar.",
    structure: "Use o PREP: Ponto, Razão, Exemplo e Ponto de novo para fechar.",
    questions: [
      "Você tem um minuto: qual é a sua proposta e por que ela importa?",
      "Isso parece caro. Por que vale o investimento?",
      "E se não der certo? Qual é o plano B?",
      "Por que fazer isso agora e não depois?",
      "Quem mais precisa aprovar e como você convence essa pessoa?",
      "Resuma sua ideia em uma frase.",
    ],
  },
  {
    id: "apresentacao",
    title: "Apresentação e pitch",
    description: "Abra, conduza e feche apresentações com segurança.",
    structure: "Problema → proposta → benefícios → chamada para ação.",
    questions: [
      "Apresente seu projeto como se a plateia nunca tivesse ouvido falar dele.",
      "Qual problema você resolve e para quem?",
      "O que torna a sua solução diferente das outras?",
      "Conte uma história curta que mostre o valor do que você faz.",
      "Feche sua apresentação com uma chamada clara: o que você quer que façam?",
    ],
  },
  {
    id: "dificeis",
    title: "Perguntas difíceis",
    description: "Clientes insatisfeitos, críticas e situações delicadas.",
    structure: "Escute, reconheça, responda com fato e proponha o próximo passo.",
    questions: [
      "Um cliente diz: “Isso está muito caro, o concorrente faz pela metade.” Responda.",
      "Um cliente reclama de um atraso que foi culpa da sua equipe. O que você diz?",
      "Seu chefe critica seu trabalho na frente da equipe. Como você responde?",
      "Alguém interrompe sua apresentação dizendo que discorda de tudo. E agora?",
      "Você cometeu um erro que afetou outras pessoas. Como você comunica isso?",
    ],
  },
];
