
export const courses = [
  {
    id: 1,
    category: "Fundamentos",
    title: "Comece a se comunicar melhor",
    description: "Aprenda os fundamentos para falar com mais clareza e intenção.",
    duration: "35 min",
    lessons: 5,
    color: "mint",
    modules: [
      {
        title: "Os fundamentos da comunicação",
        lessons: [
          {
            id: "c1-a1",
            title: "O que é comunicar bem?",
            duration: "5 min",
            content: "Comunicar bem não significa falar difícil ou utilizar palavras sofisticadas. Significa transmitir uma mensagem de forma clara, organizada e adequada à pessoa que está ouvindo. Uma boa comunicação envolve falar, ouvir e compreender.",
            exercise: "Explique, em até 60 segundos, quem você é e qual é uma ideia importante que gostaria de compartilhar."
          },
          {
            id: "c1-a2",
            title: "Clareza na comunicação",
            duration: "6 min",
            content: "A clareza acontece quando organizamos nossas ideias antes de falar. Prefira frases diretas, evite informações desnecessárias e apresente primeiro a ideia principal.",
            exercise: "Escolha um assunto do seu cotidiano e explique-o em três frases curtas e objetivas."
          },
          {
            id: "c1-a3",
            title: "Escuta ativa",
            duration: "7 min",
            content: "Escutar ativamente é prestar atenção ao que a outra pessoa comunica, sem interromper ou preparar uma resposta enquanto ela fala. Demonstrar interesse também faz parte de uma boa comunicação.",
            exercise: "Converse com alguém por dois minutos. Escute sem interromper e depois resuma o que entendeu."
          }
        ]
      },
      {
        title: "Colocando em prática",
        lessons: [
          {
            id: "c1-a4",
            title: "Organização das ideias",
            duration: "8 min",
            content: "Uma mensagem organizada costuma ter três partes: introdução, desenvolvimento e conclusão. Primeiro apresente o assunto, depois explique suas ideias e finalize reforçando a mensagem principal.",
            exercise: "Prepare uma pequena apresentação sobre um tema de sua escolha usando introdução, desenvolvimento e conclusão."
          },
          {
            id: "c1-a5",
            title: "Sua primeira evolução",
            duration: "9 min",
            content: "A evolução na comunicação acontece com prática e observação. Reconheça seus pontos fortes, identifique o que pode melhorar e estabeleça pequenos objetivos para cada exercício.",
            exercise: "Grave uma apresentação de um minuto. Depois, escute e identifique dois pontos positivos e um aspecto que deseja melhorar."
          }
        ]
      }
    ]
  },

  {
    id: 2,
    category: "Oratória",
    title: "Fale em público com confiança",
    description: "Estruture apresentações e conduza sua mensagem com segurança.",
    duration: "50 min",
    lessons: 7,
    color: "blue",
    modules: [
      {
        title: "Preparando sua apresentação",
        lessons: [
          {
            id: "c2-a1",
            title: "Entenda seu público",
            duration: "6 min",
            content: "Uma boa apresentação considera quem está ouvindo. Pense no conhecimento, nos interesses e nas expectativas do público antes de escolher os exemplos e a linguagem.",
            exercise: "Escolha um assunto e explique como você o apresentaria para colegas de trabalho e, depois, para crianças."
          },
          {
            id: "c2-a2",
            title: "Estrutura de uma apresentação",
            duration: "7 min",
            content: "Uma apresentação eficiente possui abertura, desenvolvimento e encerramento. Comece despertando interesse, desenvolva os pontos principais e finalize com uma mensagem que fique na memória.",
            exercise: "Monte um roteiro de apresentação de dois minutos sobre um tema que você domina."
          },
          {
            id: "c2-a3",
            title: "Como começar uma fala",
            duration: "6 min",
            content: "Os primeiros segundos ajudam a conquistar a atenção. Uma pergunta, uma situação cotidiana ou uma informação interessante podem funcionar como abertura.",
            exercise: "Crie três maneiras diferentes de começar uma apresentação sobre um assunto de sua escolha."
          }
        ]
      },
      {
        title: "Falando com segurança",
        lessons: [
          {
            id: "c2-a4",
            title: "Controle do nervosismo",
            duration: "8 min",
            content: "O nervosismo pode aparecer antes e durante uma apresentação. Preparação, respiração tranquila e familiaridade com o conteúdo ajudam a administrar essa sensação.",
            exercise: "Faça uma pausa, respire lentamente e apresente um assunto conhecido durante um minuto."
          },
          {
            id: "c2-a5",
            title: "Ritmo, pausas e entonação",
            duration: "7 min",
            content: "Falar muito rápido pode dificultar a compreensão. As pausas ajudam a destacar ideias importantes e permitem que o público acompanhe a mensagem.",
            exercise: "Leia um pequeno texto em voz alta. Faça pausas entre as ideias e destaque as palavras mais importantes."
          },
          {
            id: "c2-a6",
            title: "Como lidar com perguntas",
            duration: "7 min",
            content: "Ao receber uma pergunta, escute até o final, organize o pensamento e responda com objetividade. Se não souber a resposta, seja transparente.",
            exercise: "Responda à pergunta: qual habilidade você gostaria de desenvolver e por quê?"
          },
          {
            id: "c2-a7",
            title: "Sua apresentação final",
            duration: "9 min",
            content: "Agora é hora de reunir os conhecimentos. Prepare uma apresentação com começo, desenvolvimento e conclusão, utilizando pausas e exemplos para tornar a mensagem mais clara.",
            exercise: "Grave uma apresentação de dois minutos. Observe a organização, a clareza e o ritmo da sua fala."
          }
        ]
      }
    ]
  },

  {
    id: 3,
    category: "Profissional",
    title: "Comunicação no trabalho",
    description: "Melhore sua participação em reuniões e conversas profissionais.",
    duration: "40 min",
    lessons: 6,
    color: "lavender",
    modules: [
      {
        title: "Comunicação profissional",
        lessons: [
          {
            id: "c3-a1",
            title: "Comunicação no ambiente de trabalho",
            duration: "6 min",
            content: "A comunicação profissional exige clareza, respeito e adequação ao contexto. A forma como transmitimos informações influencia o entendimento e a colaboração entre pessoas.",
            exercise: "Explique uma atividade do seu trabalho como se estivesse orientando um novo colega."
          },
          {
            id: "c3-a2",
            title: "Participação em reuniões",
            duration: "7 min",
            content: "Participar de reuniões exige escuta, objetividade e organização. Apresente suas ideias de maneira direta e respeite o espaço de fala dos demais participantes.",
            exercise: "Prepare uma sugestão de melhoria para uma situação profissional e apresente em até um minuto."
          },
          {
            id: "c3-a3",
            title: "Como apresentar suas ideias",
            duration: "7 min",
            content: "Para defender uma ideia, apresente o problema, explique sua proposta e mostre os benefícios esperados. Exemplos concretos ajudam a tornar a mensagem mais convincente.",
            exercise: "Escolha um problema cotidiano e apresente uma solução com três argumentos."
          }
        ]
      },
      {
        title: "Desenvolvendo sua postura profissional",
        lessons: [
          {
            id: "c3-a4",
            title: "Feedback com respeito",
            duration: "6 min",
            content: "Um feedback construtivo descreve uma situação, explica seu impacto e apresenta uma sugestão de melhoria. O respeito deve estar presente tanto ao falar quanto ao receber opiniões.",
            exercise: "Imagine que um colega precisa melhorar a organização de uma tarefa. Como você daria esse feedback?"
          },
          {
            id: "c3-a5",
            title: "Comunicação em entrevistas",
            duration: "7 min",
            content: "Em uma entrevista, procure responder com clareza, apresentar exemplos reais e relacionar suas experiências à oportunidade. Evite respostas muito longas ou vagas.",
            exercise: "Responda à pergunta: fale sobre uma situação em que você precisou resolver um problema."
          },
          {
            id: "c3-a6",
            title: "Seu desenvolvimento profissional",
            duration: "7 min",
            content: "A comunicação é uma habilidade que se desenvolve continuamente. Observe suas conversas, pratique apresentações e transforme cada experiência em uma oportunidade de aprendizado.",
            exercise: "Grave uma apresentação profissional de um minuto falando sobre suas habilidades e seus objetivos."
          }
        ]
      }
    ]
  },

  {
    id: 4,
    category: "Presença",
    title: "Voz, corpo e presença",
    description: "Respire, articule e use o corpo para sustentar sua mensagem em qualquer palco — inclusive na câmera.",
    duration: "42 min",
    lessons: 6,
    color: "mint",
    modules: [
      {
        title: "Sua voz e seu corpo",
        lessons: [
          {
            id: "c4-a1",
            title: "Respiração e projeção da voz",
            duration: "6 min",
            content: "A voz nasce do ar: respiração abdominal e articulação clara projetam sua fala sem gritar nem forçar a garganta.",
            exercise: "Faça o exercício de respiração da aula e depois leia um parágrafo em voz alta, falando para a última pessoa da sala."
          },
          {
            id: "c4-a2",
            title: "Dicção clara e vícios de linguagem",
            duration: "7 min",
            content: "Complete as palavras, troque “ééé, tipo, né?” por pausas curtas e treine a articulação todos os dias.",
            exercise: "Grave um minuto falando de um tema qualquer e conte quantas vezes os vícios de linguagem aparecem."
          },
          {
            id: "c4-a3",
            title: "Linguagem corporal: postura, gestos e olhar",
            duration: "7 min",
            content: "Pés firmes, ombros soltos, gestos que ilustram a ideia e olhar que conecta com uma pessoa por frase.",
            exercise: "Apresente um tema por um minuto de pé, contando os pontos nos dedos e olhando para pontos diferentes da sala."
          }
        ]
      },
      {
        title: "Presença em qualquer palco",
        lessons: [
          {
            id: "c4-a4",
            title: "Storytelling: histórias que grudam",
            duration: "8 min",
            content: "Cenário, conflito, virada e lição: a estrutura de história curta que faz a plateia lembrar da sua mensagem.",
            exercise: "Conte em até dois minutos uma história real sua usando cenário, conflito, virada e lição."
          },
          {
            id: "c4-a5",
            title: "Improviso sem travar",
            duration: "7 min",
            content: "Tema surpresa não precisa de dom: posição clara e método PREP organizam qualquer resposta sob pressão.",
            exercise: "Sorteie um objeto perto de você e fale um minuto sobre ele usando Ponto, Razão, Exemplo e Ponto."
          },
          {
            id: "c4-a6",
            title: "Falar para câmera e reuniões online",
            duration: "7 min",
            content: "Câmera na altura dos olhos, luz de frente e olhar para a lente: os ajustes que mudam sua presença na tela.",
            exercise: "Grave um vídeo de um minuto se apresentando, com câmera na altura dos olhos e olhar para a lente nos pontos-chave."
          }
        ]
      }
    ]
  }
];

export const activities = [
  {
    id: 1,
    title: "Apresente uma ideia em 60 segundos",
    detail: "Treine clareza e objetividade",
    time: "5 min"
  },
  {
    id: 2,
    title: "Conte uma história curta",
    detail: "Cenário, conflito, virada e lição",
    time: "8 min"
  },
  {
    id: 3,
    title: "Responda a uma pergunta inesperada",
    detail: "Responda com o método PREP",
    time: "6 min"
  }
];
