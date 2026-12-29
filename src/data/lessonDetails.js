// Conteúdo aprofundado das aulas, separado da lista de cursos (mockData.js)
// para facilitar revisar e expandir cada aula sem mexer na estrutura.
// Cada aula tem: objetivo, texto em parágrafos, pontos-chave, exemplo
// fraco x forte, um modelo para adaptar, erro comum e quiz rápido.

export const lessonDetails = {
  // ---------- Curso 1: Comece a se comunicar melhor ----------
  "c1-a1": {
    objective: "Entender que comunicar bem é fazer a outra pessoa compreender — não falar bonito.",
    paragraphs: [
      "Muita gente trava porque acha que comunicar bem exige vocabulário difícil, voz de locutor ou frases perfeitas. Não exige. Comunicar bem é a mensagem chegar do outro lado do jeito que você imaginou: a pessoa entende, lembra e sabe o que fazer com aquilo.",
      "Isso muda o foco. Em vez de pensar “será que estou falando bonito?”, a pergunta passa a ser “será que a pessoa entendeu o que eu quis dizer?”. Quem fala pensando em quem ouve escolhe palavras mais simples, dá exemplos e percebe quando precisa explicar de outro jeito.",
      "Comunicação também não é só falar. Ouvir, observar a reação da pessoa e ajustar a fala fazem parte do processo. Uma conversa boa é uma troca, não um discurso — e é exatamente isso que vamos treinar neste curso.",
    ],
    keyPoints: [
      "Clareza vale mais que vocabulário difícil",
      "Pense em quem ouve, não só no que você quer dizer",
      "Ouvir e ajustar a fala faz parte de comunicar",
      "Se a pessoa entendeu e lembrou, você comunicou bem",
    ],
    example: {
      weak: "“É imprescindível que efetuemos a otimização dos processos comunicacionais.”",
      strong: "“A gente precisa se falar melhor para não ter retrabalho.”",
    },
    model: "“Oi, eu sou [seu nome], trabalho com [sua área] e uma coisa que eu quero compartilhar é [sua ideia em uma frase].”",
    mistake: "Tentar impressionar com palavras difíceis e perder a pessoa logo no começo.",
    quiz: {
      question: "Qual é o melhor sinal de que você comunicou bem?",
      options: [
        "Usou palavras sofisticadas",
        "A pessoa entendeu e consegue repetir a ideia",
        "Falou por bastante tempo sem parar",
      ],
      answer: 1,
      explanation: "Comunicação boa se mede pelo que o outro entendeu, não pelo tamanho das palavras.",
    },
  },
  "c1-a2": {
    objective: "Organizar a ideia antes de falar para ser direto sem parecer seco.",
    paragraphs: [
      "A maior parte da confusão ao falar nasce antes da primeira palavra: a ideia ainda está bagunçada na cabeça. Quando você começa a falar sem saber onde quer chegar, a fala vira um passeio — e quem ouve se perde no caminho.",
      "Uma técnica simples é começar pela conclusão. Diga primeiro o ponto principal e só depois explique os motivos. Isso se chama “começar pelo fim” e funciona em reunião, em mensagem de áudio e até em conversa em família: a pessoa sabe desde o início para onde a conversa vai.",
      "Frases curtas também ajudam. Uma ideia por frase, sem empilhar três assuntos na mesma respiração. E corte o que não muda nada: se uma informação não ajuda a pessoa a entender ou decidir, ela provavelmente pode sair.",
    ],
    keyPoints: [
      "Comece pela ideia principal, depois explique",
      "Uma ideia por frase",
      "Corte o que não ajuda a entender ou decidir",
      "Se você não sabe resumir em uma frase, ainda não organizou",
    ],
    example: {
      weak: "“Então, ontem eu estava pensando, porque teve aquela situação, e aí o pessoal comentou, e no fim eu acho que talvez a gente devesse mudar o horário.”",
      strong: "“Minha sugestão é mudar o horário da reunião. Assim todo mundo consegue participar.”",
    },
    model: "“O ponto principal é [conclusão]. Isso importa porque [motivo]. O que eu proponho é [próximo passo].”",
    mistake: "Contar toda a história antes de dizer o que você quer — a pessoa desliga no meio.",
    quiz: {
      question: "Ao pedir algo importante, o que vem primeiro?",
      options: [
        "Toda a história que levou até ali",
        "O pedido ou a conclusão, depois os motivos",
        "Um pedido de desculpas por incomodar",
      ],
      answer: 1,
      explanation: "Começar pela conclusão orienta quem ouve e deixa os motivos mais fáceis de acompanhar.",
    },
  },
  "c1-a3": {
    objective: "Escutar de verdade, sem interromper nem preparar a resposta enquanto o outro fala.",
    paragraphs: [
      "Escutar parece passivo, mas é uma das habilidades mais ativas da comunicação. Enquanto a outra pessoa fala, nosso cérebro já quer responder, discordar ou contar uma história parecida. Escuta ativa é segurar esse impulso e prestar atenção até o fim.",
      "Na prática, funciona assim: deixe a pessoa terminar, observe o que ela está sentindo além das palavras e, antes de responder, resuma o que entendeu. Algo como “entendi que você está preocupado com o prazo, é isso?”. Esse resumo mostra respeito e evita responder a algo que a pessoa nem disse.",
      "Quem se sente ouvido baixa a guarda. Conversas difíceis ficam mais leves, conflitos diminuem e as pessoas passam a procurar você para conversar — porque sabem que vão ser compreendidas, não só respondidas.",
    ],
    keyPoints: [
      "Não interrompa nem monte a resposta enquanto ouve",
      "Resuma o que entendeu antes de opinar",
      "Preste atenção também no sentimento, não só nas palavras",
      "Perguntar “é isso mesmo?” evita mal-entendidos",
    ],
    example: {
      weak: "Pessoa: “Estou exausta com esse plantão…” — Você: “Eu também, semana passada foi pior ainda.”",
      strong: "Pessoa: “Estou exausta com esse plantão…” — Você: “Parece que foi bem pesado hoje. O que aconteceu?”",
    },
    model: "“Se eu entendi bem, você quer dizer que [resumo]. É isso?”",
    mistake: "Transformar a fala do outro em trampolim para falar de você.",
    quiz: {
      question: "Qual atitude mostra escuta ativa?",
      options: [
        "Resumir o que a pessoa disse antes de responder",
        "Responder rápido para mostrar que entendeu",
        "Contar uma experiência parecida sua",
      ],
      answer: 0,
      explanation: "Resumir confirma o entendimento e faz a pessoa se sentir ouvida.",
    },
  },
  "c1-a4": {
    objective: "Montar qualquer fala com começo, meio e fim — mesmo sem roteiro escrito.",
    paragraphs: [
      "Toda fala que funciona tem a mesma espinha dorsal: introdução, desenvolvimento e conclusão. Na introdução você diz sobre o que vai falar e por que isso importa. No desenvolvimento, apresenta os pontos principais. Na conclusão, reforça a mensagem e diz o próximo passo.",
      "Isso não é coisa só de palestra. Vale para apresentar um trabalho, pedir um aumento, explicar um problema para a chefia ou contar uma novidade para a família. Quando a estrutura está clara na sua cabeça, você não se perde — e quem ouve acompanha sem esforço.",
      "Um truque prático: limite o desenvolvimento a três pontos. Três ideias a pessoa guarda; sete ela esquece. Se tiver mais coisas para dizer, agrupe as parecidas até sobrarem três blocos grandes.",
    ],
    keyPoints: [
      "Introdução: o que é e por que importa",
      "Desenvolvimento: no máximo três pontos principais",
      "Conclusão: reforce a mensagem e o próximo passo",
      "Estrutura clara na cabeça = fala sem se perder",
    ],
    example: {
      weak: "“A gente tem vários problemas: falta material, o sistema cai, o horário é ruim, ninguém avisa nada, e outra coisa…”",
      strong: "“Temos três problemas principais: material, sistema e comunicação. Vou falar de cada um e fechar com uma proposta.”",
    },
    model: "“Hoje eu quero falar sobre [tema]. São três pontos: [1], [2] e [3]. Para fechar, minha proposta é [conclusão].”",
    mistake: "Começar pelo meio, sem dizer sobre o que é a fala — a pessoa fica tentando adivinhar.",
    quiz: {
      question: "Por que limitar o desenvolvimento a três pontos?",
      options: [
        "Porque três é um número de sorte",
        "Porque quem ouve guarda melhor poucas ideias bem organizadas",
        "Porque falar mais que isso é proibido",
      ],
      answer: 1,
      explanation: "Poucos pontos claros são lembrados; muitos pontos soltos se perdem.",
    },
  },
  "c1-a5": {
    objective: "Avaliar sua própria fala com carinho e critério, sem se punir.",
    paragraphs: [
      "Evoluir na comunicação não é um salto, é um ciclo: praticar, observar, ajustar e praticar de novo. O problema é que muita gente só faz a primeira parte — ou se critica tanto que desiste antes de melhorar.",
      "A gravação é sua melhor professora. Ao se ouvir, procure primeiro dois pontos positivos: talvez sua voz seja acolhedora, sua explicação tenha sido clara, seu ritmo esteja bom. Só depois escolha UM ponto para melhorar na próxima vez. Um de cada vez, sempre.",
      "Guarde suas gravações ao longo das semanas. Comparar o primeiro áudio com o de um mês depois é a prova mais convincente de evolução — e o combustível para continuar quando bater o desânimo.",
    ],
    keyPoints: [
      "Ciclo da evolução: praticar, observar, ajustar, repetir",
      "Dois pontos positivos antes de qualquer crítica",
      "Um ponto de melhoria por vez",
      "Guarde gravações antigas para enxergar o progresso",
    ],
    example: {
      weak: "“Minha voz é horrível, eu falo tudo errado, não nasci para isso.”",
      strong: "“Minha explicação foi clara e eu mantive o ritmo. Na próxima, quero fazer pausas maiores entre as ideias.”",
    },
    model: "“O que funcionou: [ponto 1] e [ponto 2]. Na próxima vez, vou cuidar de [um ajuste].”",
    mistake: "Tentar corrigir tudo de uma vez e travar na hora de falar.",
    quiz: {
      question: "Ao rever sua gravação, qual é a melhor ordem?",
      options: [
        "Listar todos os erros de uma vez",
        "Dois pontos positivos, depois um ponto para melhorar",
        "Apagar sem ouvir, para não passar vergonha",
      ],
      answer: 1,
      explanation: "Reconhecer o que funciona dá base para ajustar um ponto por vez, sem travar.",
    },
  },

  // ---------- Curso 2: Fale em público com confiança ----------
  "c2-a1": {
    objective: "Adaptar a mesma mensagem para públicos diferentes sem perder a essência.",
    paragraphs: [
      "Não existe fala boa no abstrato: existe fala boa para aquelas pessoas, naquele momento. Antes de montar qualquer apresentação, responda três perguntas: quem vai ouvir, o que essas pessoas já sabem do assunto e o que eu quero que elas façam ou sintam ao final.",
      "Com essas respostas, você escolhe exemplos do mundo delas, ajusta o vocabulário e decide o tom. Explicar um procedimento para colegas de profissão é uma fala; explicar o mesmo procedimento para um paciente e sua família é outra completamente diferente — e as duas podem estar certas.",
      "Um erro clássico é falar para impressionar quem sabe mais que você, usando termos técnicos desnecessários. Quem domina um assunto consegue explicá-lo de forma simples. Simplicidade aqui não é pobreza: é respeito pelo tempo de quem ouve.",
    ],
    keyPoints: [
      "Quem ouve, o que já sabe, o que deve fazer depois",
      "Exemplos do mundo do público conectam mais",
      "Ajuste vocabulário e tom sem mudar a essência",
      "Explicar simples é sinal de domínio, não de fraqueza",
    ],
    example: {
      weak: "“Vamos implementar um protocolo de triagem com classificação de risco estratificada.” (para pacientes na sala de espera)",
      strong: "“A gente atende primeiro quem está em situação mais grave. Por isso, nem sempre é por ordem de chegada.”",
    },
    model: "“Para vocês, o mais importante disso é [benefício para este público]. Vou mostrar como funciona na prática.”",
    mistake: "Usar a mesma fala, com os mesmos exemplos, para qualquer plateia.",
    quiz: {
      question: "Antes de montar uma apresentação, a primeira pergunta é:",
      options: [
        "Quais slides eu vou usar?",
        "Quem vai ouvir e o que eu quero que façam depois?",
        "Como eu pareço mais inteligente?",
      ],
      answer: 1,
      explanation: "Público e objetivo definem exemplos, vocabulário e tom de toda a fala.",
    },
  },
  "c2-a2": {
    objective: "Estruturar uma apresentação com abertura, desenvolvimento e fechamento que grudam.",
    paragraphs: [
      "Apresentação boa tem uma ideia central — uma frase que resume tudo. Se você não consegue dizer em uma frase qual é a sua mensagem, a plateia também não vai conseguir. Defina essa frase primeiro; todo o resto serve para sustentá-la.",
      "Na abertura, ganhe atenção e diga para onde a fala vai. No desenvolvimento, apresente no máximo três pontos, cada um com um exemplo ou dado concreto. Use frases de transição (“o segundo ponto é…”, “isso nos leva a…”) para a plateia não se perder entre um bloco e outro.",
      "No fechamento, volte à ideia central com outras palavras e termine com um convite claro: o que você quer que as pessoas façam, pensem ou sintam. Terminar com “era isso, obrigado” desperdiça o momento mais lembrado da fala: o final.",
    ],
    keyPoints: [
      "Uma ideia central resumível em uma frase",
      "Abertura ganha atenção e mostra o caminho",
      "Até três pontos, com exemplo ou dado em cada um",
      "Fechamento reforça a ideia e faz um convite claro",
    ],
    example: {
      weak: "“…e era isso que eu tinha para falar. Obrigado.”",
      strong: "“Resumindo: comunicar bem é ser entendido. Hoje mesmo, escolha uma conversa e comece pela ideia principal.”",
    },
    model: "“Minha mensagem de hoje é [ideia central]. Vou mostrar isso em três pontos: [1], [2] e [3].”",
    mistake: "Querer falar de tudo e não deixar nenhuma ideia principal na cabeça da plateia.",
    quiz: {
      question: "O que é a ideia central de uma apresentação?",
      options: [
        "O título do primeiro slide",
        "A frase que resume a mensagem inteira",
        "A parte mais longa da fala",
      ],
      answer: 1,
      explanation: "Se a mensagem cabe em uma frase, a plateia consegue guardá-la e repeti-la.",
    },
  },
  "c2-a3": {
    objective: "Começar uma fala prendendo a atenção nos primeiros 30 segundos.",
    paragraphs: [
      "Os primeiros segundos decidem se a plateia vai acompanhar você ou pegar o celular. Começar com “bom dia, meu nome é… e hoje eu vou falar sobre…” é educado, mas não prende ninguém. Guarde a apresentação pessoal para depois do gancho.",
      "Aberturas que funcionam: uma pergunta que faz pensar (“quantas vezes você já saiu de uma reunião sem entender nada?”), uma situação cotidiana reconhecível, um dado surpreendente ou uma história curta que já entra no tema. O segredo é a abertura prometer algo que a fala vai entregar.",
      "Evite começar pedindo desculpas (“desculpa, estou nervosa”, “não preparei muito”). Isso diminui você antes da primeira ideia. Respire, olhe para a plateia, faça uma pausa curta e comece com a frase mais forte que você preparou.",
    ],
    keyPoints: [
      "Gancho primeiro, apresentação pessoal depois",
      "Pergunta, situação cotidiana, dado ou história curta",
      "A abertura promete o que a fala entrega",
      "Nunca comece pedindo desculpas",
    ],
    example: {
      weak: "“Desculpa gente, estou meio nervosa. Meu nome é Ana e hoje vou falar de comunicação.”",
      strong: "“Você já explicou algo três vezes e a pessoa continuou sem entender? Hoje eu vou mostrar por que isso acontece.”",
    },
    model: "“[Pergunta ou situação que a plateia reconhece]. É sobre isso que eu quero falar com vocês hoje.”",
    mistake: "Gastar o primeiro minuto com agradecimentos e desculpas antes de qualquer ideia.",
    quiz: {
      question: "Qual abertura prende mais a atenção?",
      options: [
        "“Desculpa, não preparei muito bem…”",
        "“Você já saiu de uma reunião sem entender o que foi decidido?”",
        "“Bom dia. Meu nome é… e o tema de hoje é…”",
      ],
      answer: 1,
      explanation: "Uma pergunta reconhecível faz a plateia se ver na situação e querer a resposta.",
    },
  },
  "c2-a4": {
    objective: "Transformar o nervosismo em energia utilizável, com um ritual simples antes de falar.",
    paragraphs: [
      "Sentir frio na barriga antes de falar em público é normal — acontece com palestrantes experientes também. O nervosismo é o corpo se preparando: coração acelera, respiração encurta, mãos suam. O problema não é sentir; é deixar isso comandar a fala.",
      "Um ritual de dois minutos ajuda: respire devagar soltando o ar mais lentamente do que puxa, solte os ombros, apoie os pés no chão e lembre da sua primeira frase — só a primeira. Quem sabe como começa, geralmente destrava o resto. Chegar antes, testar o microfone e conhecer a sala também reduzem o desconhecido, que é o maior alimentador do medo.",
      "Durante a fala, se travar: pause, beba água, olhe para uma pessoa por vez e retome da ideia, não da frase exata. A plateia percebe muito menos o seu nervosismo do que você imagina — e torce por você bem mais do que você supõe.",
    ],
    keyPoints: [
      "Nervosismo é preparação do corpo, não defeito",
      "Respiração lenta, ombros soltos, pés no chão",
      "Decore só a primeira frase; o resto flui",
      "Travou? Pause, água, retome pela ideia",
    ],
    example: {
      weak: "Chegar correndo, abrir os slides sem testar e começar falando rápido para “acabar logo”.",
      strong: "Chegar 15 minutos antes, testar o som, respirar, olhar a sala e começar devagar com a frase preparada.",
    },
    model: "Ritual: 4 respirações lentas → ombros soltos → primeira frase na cabeça → olhar para a plateia → começar.",
    mistake: "Tentar eliminar o nervosismo em vez de aprender a falar com ele presente.",
    quiz: {
      question: "Se você travar no meio da fala, o melhor é:",
      options: [
        "Falar mais rápido para compensar",
        "Pausar, beber água e retomar pela ideia principal",
        "Pedir desculpas várias vezes",
      ],
      answer: 1,
      explanation: "A pausa devolve o controle e a plateia quase não percebe a travada.",
    },
  },
  "c2-a5": {
    objective: "Usar ritmo, pausas e entonação para a plateia acompanhar e sentir a mensagem.",
    paragraphs: [
      "A voz é um instrumento com vários botões: velocidade, volume, tom e pausa. Falar tudo no mesmo ritmo e no mesmo tom — a famosa voz de leitura — faz a plateia desligar, mesmo que o conteúdo seja ótimo.",
      "A pausa é o botão mais poderoso e o menos usado. Pausar antes de uma ideia importante cria expectativa; pausar depois dela dá tempo de a ideia assentar. Pausa também substitui os vícios de linguagem: em vez de “ééé… tipo… né?”, silêncio curto e frase nova. Soa muito mais seguro.",
      "Varie a entonação destacando as palavras que carregam o sentido da frase. E cuide da velocidade: quem está nervoso acelera. Se perceber que acelerou, termine a frase, pause e recomece mais devagar — ninguém vai reclamar de uma fala clara.",
    ],
    keyPoints: [
      "Varie velocidade, volume e tom ao longo da fala",
      "Pausa antes e depois das ideias importantes",
      "Silêncio curto substitui “ééé”, “tipo”, “né?”",
      "Acelerou? Termine a frase, pause, recomece devagar",
    ],
    example: {
      weak: "“Então a gente precisa, tipo, melhorar a comunicação, né, porque senão dá problema, ééé, e aí…” (tudo rápido, sem pausa)",
      strong: "“A gente precisa melhorar a comunicação. [pausa] Sem isso, o problema se repete.”",
    },
    model: "Leia uma frase destacando uma palavra por vez: “EU não disse isso / eu NÃO disse isso / eu não disse ISSO”. Percebe como o sentido muda?",
    mistake: "Preencher todo silêncio com vícios de linguagem por medo da pausa.",
    quiz: {
      question: "Para que serve a pausa numa apresentação?",
      options: [
        "Para mostrar que você esqueceu o texto",
        "Para destacar ideias e dar tempo de a plateia absorver",
        "Para a fala durar mais tempo",
      ],
      answer: 1,
      explanation: "Pausa é ênfase: ela marca o que importa e organiza a escuta.",
    },
  },
  "c2-a6": {
    objective: "Responder perguntas — inclusive as difíceis — sem perder o rumo, usando o método PREP.",
    paragraphs: [
      "Pergunta da plateia não é ataque: é sinal de interesse. O segredo é não responder no impulso. Escute até o fim, faça uma pausa curta para organizar e, se a pergunta for confusa, reformule: “você quer saber se… é isso?”. Ganhar três segundos muda a qualidade da resposta.",
      "Para responder com estrutura, use o PREP: Ponto (sua resposta direta), Razão (por que você pensa assim), Exemplo (um caso concreto) e Ponto de novo (reforce a resposta). Em 30 a 60 segundos você responde completo, sem enrolar e sem fugir.",
      "Não sabe a resposta? Diga com tranquilidade: “não tenho esse dado agora, mas vou verificar e retorno”. Inventar destrói sua credibilidade; admitir e comprometer-se com o retorno aumenta. E com pergunta hostil, responda ao conteúdo, não ao tom — calma desarma provocação.",
    ],
    keyPoints: [
      "Escute até o fim e pause antes de responder",
      "PREP: Ponto, Razão, Exemplo, Ponto",
      "Não sabe? Admita e comprometa-se a retornar",
      "Responda ao conteúdo, não ao tom da pergunta",
    ],
    example: {
      weak: "“Então… é complicado, depende de muita coisa, cada caso é um caso, né…”",
      strong: "“Minha resposta é sim. Porque o custo de não fazer é maior. No mês passado, por exemplo, perdemos dois dias com retrabalho. Por isso, defendo que a gente faça.”",
    },
    model: "“[Ponto]. Isso porque [razão]. Um exemplo: [caso]. Então, reforçando: [ponto].”",
    mistake: "Responder no impulso, enrolar ou inventar um dado que você não tem.",
    quiz: {
      question: "No método PREP, o que vem logo depois do Ponto?",
      options: ["Um pedido de desculpas", "A Razão, seguida de um Exemplo", "Outra pergunta para a plateia"],
      answer: 1,
      explanation: "Ponto, Razão, Exemplo e Ponto de novo: resposta direta, sustentada e fechada.",
    },
  },
  "c2-a7": {
    objective: "Juntar tudo numa apresentação completa de dois minutos e avaliar o resultado.",
    paragraphs: [
      "Chegou a hora de amarrar o curso: público definido, ideia central em uma frase, abertura com gancho, até três pontos com exemplos, pausas nos lugares certos e fechamento com convite. Dois minutos bem estruturados valem mais que dez minutos soltos.",
      "Prepare-se do jeito certo: monte um roteiro de tópicos, não um texto decorado palavra por palavra. Quem decora texto trava quando esquece uma palavra; quem domina a estrutura encontra outro caminho para a mesma ideia. Ensaie em voz alta, de pé, pelo menos três vezes — ensaio mental não conta.",
      "Grave a apresentação final e compare com sua primeira gravação do curso. Avalie com a régua que você aprendeu: a ideia central ficou clara? A abertura prendeu? Houve pausas? O fechamento convidou para algo? Essa comparação é o seu certificado mais honesto.",
    ],
    keyPoints: [
      "Roteiro de tópicos, não texto decorado",
      "Ensaie em voz alta, de pé, no mínimo três vezes",
      "Grave e compare com a primeira gravação",
      "Avalie: ideia central, abertura, pausas, fechamento",
    ],
    example: {
      weak: "Decorar o texto inteiro na véspera e ler os slides de costas para a plateia.",
      strong: "Roteiro com 5 tópicos, três ensaios em voz alta e uma gravação para revisar antes do dia.",
    },
    model: "Estrutura dos 2 minutos: gancho (15s) → ideia central (15s) → três pontos com exemplos (70s) → fechamento com convite (20s).",
    mistake: "Decorar palavra por palavra e travar ao esquecer uma frase.",
    quiz: {
      question: "Qual é a melhor forma de se preparar para apresentar?",
      options: [
        "Decorar o texto completo",
        "Dominar a estrutura em tópicos e ensaiar em voz alta",
        "Confiar no improviso total",
      ],
      answer: 1,
      explanation: "Estrutura dominada permite recuperar qualquer travada sem perder a mensagem.",
    },
  },

  // ---------- Curso 3: Comunicação no trabalho ----------
  "c3-a1": {
    objective: "Comunicar no trabalho com clareza, respeito e registro adequado a cada situação.",
    paragraphs: [
      "No trabalho, cada mensagem tem um custo: tempo de quem lê ou ouve. Comunicação profissional boa é a que respeita esse tempo — vai direto ao ponto, deixa claro o que precisa acontecer e não gera retrabalho por mal-entendido.",
      "O registro muda conforme o contexto: conversar com um colega próximo é uma coisa; falar com a chefia, atender um cliente ou registrar algo por escrito é outra. Adaptar o tom não é falsidade, é profissionalismo. A mesma informação pode ser dita de forma informal, neutra ou formal sem perder a verdade.",
      "Outro cuidado: separar fato de interpretação. “O relatório atrasou dois dias” é fato. “Você não se importa com prazos” é interpretação — e gera defesa, não solução. Quem comunica fatos com respeito consegue resolver problemas sem criar conflitos desnecessários.",
    ],
    keyPoints: [
      "Respeite o tempo de quem ouve: direto ao ponto",
      "Adapte o tom ao contexto e à pessoa",
      "Separe fato de interpretação",
      "Deixe claro o que precisa acontecer depois",
    ],
    example: {
      weak: "“Você nunca entrega nada no prazo, assim não dá.”",
      strong: "“O relatório chegou dois dias depois do combinado e isso atrasou a reunião. O que a gente pode ajustar para o próximo?”",
    },
    model: "“[Fato observado]. Isso impacta [consequência]. Minha sugestão é [proposta]. O que você acha?”",
    mistake: "Misturar julgamento da pessoa com o problema que precisa ser resolvido.",
    quiz: {
      question: "Qual frase separa fato de interpretação?",
      options: [
        "“Você não se importa com a equipe.”",
        "“A entrega atrasou dois dias e impactou a reunião.”",
        "“Todo mundo sabe que você é enrolado.”",
      ],
      answer: 1,
      explanation: "Fato descreve o que aconteceu; interpretação julga a pessoa e gera defesa.",
    },
  },
  "c3-a2": {
    objective: "Participar de reuniões com objetividade e sair delas com decisões claras.",
    paragraphs: [
      "Reunião boa tem pauta, tempo e decisão. Antes de entrar, saiba qual é o objetivo e o que você precisa levar ou defender. Quem entra sem preparo ou fala demais sem foco, ou sai sem dizer o que precisava — os dois perdem.",
      "Ao falar, use a estrutura curta: contexto em uma frase, sua posição ou proposta, e o que você pede do grupo. “Sobre o cronograma: estamos dois dias atrasados. Minha proposta é priorizar a entrega X. Preciso da aprovação de vocês hoje.” Trinta segundos e todo mundo entendeu.",
      "Escute as outras falas sem interromper, anote decisões e responsáveis e, no fim, confirme: “ficou combinado que…”. Essa confirmação simples evita a clássica reunião seguinte para discutir o que já tinha sido decidido.",
    ],
    keyPoints: [
      "Entre sabendo o objetivo e o seu ponto",
      "Contexto, proposta e pedido — nessa ordem",
      "Não interrompa; anote decisões e responsáveis",
      "Confirme o combinado antes de sair",
    ],
    example: {
      weak: "“Então, eu estava pensando em várias coisas, semana passada aconteceu um negócio, e aí…” (cinco minutos sem chegar ao ponto)",
      strong: "“Sobre o cronograma: dois dias de atraso. Proponho priorizar a entrega X. Preciso da aprovação hoje.”",
    },
    model: "“Sobre [tema]: [situação em uma frase]. Minha proposta é [proposta]. Preciso de [decisão ou apoio].”",
    mistake: "Falar sem proposta e sem pedido — a reunião anda em círculos.",
    quiz: {
      question: "Qual é a estrutura curta para falar em reunião?",
      options: [
        "História completa, detalhes e desabafo",
        "Contexto, proposta e pedido",
        "Esperar alguém perguntar sua opinião",
      ],
      answer: 1,
      explanation: "Contexto situa, proposta avança e pedido gera decisão.",
    },
  },
  "c3-a3": {
    objective: "Defender uma ideia com problema, proposta e benefícios — sem parecer que está vendendo fumaça.",
    paragraphs: [
      "Ideia boa mal apresentada morre na sala. Para defender a sua, monte o caminho que a cabeça de quem ouve faz naturalmente: primeiro o problema (o que está acontecendo e quanto custa), depois a proposta (o que você sugere) e então os benefícios (o que melhora, para quem).",
      "Argumento forte mistura três tipos de prova: lógica (dados, números, fatos), credibilidade (sua experiência, exemplos de quem já fez) e emoção (o impacto nas pessoas). Só número convence a cabeça, mas não move ninguém; só emoção empolga, mas não sustenta decisão. Combine.",
      "Antecipe a objeção mais provável e responda antes que ela vire resistência: “você pode estar pensando no custo; ele se paga em dois meses porque…”. Quem mostra que pensou nos contras ganha confiança para os prós.",
    ],
    keyPoints: [
      "Problema, proposta e benefícios — nessa ordem",
      "Combine dado, credibilidade e impacto nas pessoas",
      "Exemplo concreto vale mais que adjetivo",
      "Responda à objeção provável antes que ela apareça",
    ],
    example: {
      weak: "“A gente devia mudar o sistema porque ele é muito ruim e todo mundo reclama.”",
      strong: "“Perdemos cerca de 5 horas por semana com retrabalho no sistema atual. Minha proposta é migrar para a ferramenta X, que a equipe do setor Y já usa. Em dois meses o custo se paga.”",
    },
    model: "“Hoje acontece [problema com custo]. Proponho [solução]. Com isso, ganhamos [benefício]. A principal dúvida costuma ser [objeção], e a resposta é [resposta].”",
    mistake: "Começar pela solução sem mostrar o problema — ninguém sente necessidade de mudar.",
    quiz: {
      question: "Ao defender uma ideia, o que vem primeiro?",
      options: ["A solução detalhada", "O problema e o custo dele", "Os elogios à própria ideia"],
      answer: 1,
      explanation: "Quem entende o problema recebe a proposta como resposta, não como imposição.",
    },
  },
  "c3-a4": {
    objective: "Dar e receber feedback sem machucar a relação nem perder a mensagem.",
    paragraphs: [
      "Feedback bom não é elogio vazio nem bronca disfarçada: é informação útil para a pessoa melhorar. A estrutura que funciona tem três partes: a situação observada, o impacto dela e uma sugestão concreta. “Na apresentação de ontem, os slides tinham muito texto e a plateia se perdeu. Na próxima, que tal um tópico por slide?”",
      "Fale do comportamento, não da pessoa. “Você é desorganizado” fecha a conversa; “os arquivos chegaram sem nome e eu não achei o certo” abre caminho para resolver. E faça em particular, perto do fato, sem plateia — feedback público vira exposição.",
      "Receber feedback também é habilidade: escute sem interromper, agradeça, pergunte um exemplo se não entendeu e decida depois o que aproveitar. Nem todo feedback está certo, mas todo feedback mostra como você está sendo percebido — e isso é informação valiosa.",
    ],
    keyPoints: [
      "Situação, impacto e sugestão concreta",
      "Comportamento, não identidade da pessoa",
      "Em particular e perto do fato",
      "Ao receber: escute, agradeça, decida depois",
    ],
    example: {
      weak: "“Você é muito enrolado para apresentar, precisa melhorar isso aí.”",
      strong: "“Na apresentação de ontem, você leu os slides e a plateia dispersou. Na próxima, tenta falar olhando para as pessoas, com tópicos curtos no slide.”",
    },
    model: "“Na situação [X], aconteceu [comportamento] e o impacto foi [impacto]. Minha sugestão é [sugestão]. Faz sentido para você?”",
    mistake: "Guardar feedback por meses e despejar tudo de uma vez, com raiva acumulada.",
    quiz: {
      question: "Qual feedback tem mais chance de funcionar?",
      options: [
        "“Você precisa ser mais profissional.”",
        "“Ontem o relatório veio sem os totais e eu refiz as contas. Pode incluir os totais na próxima?”",
        "“Todo mundo comentou do seu trabalho.”",
      ],
      answer: 1,
      explanation: "Situação concreta, impacto claro e sugestão prática: a pessoa sabe exatamente o que ajustar.",
    },
  },
  "c3-a5": {
    objective: "Responder entrevistas com exemplos reais e respostas do tamanho certo.",
    paragraphs: [
      "Entrevista não é prova de memória: é uma conversa para a empresa imaginar você trabalhando lá. Respostas boas têm exemplo real. Em vez de “sou muito organizado”, conte uma situação: “no meu último trabalho, reorganizei a escala e reduzimos as faltas”. Exemplo convence; adjetivo, não.",
      "Para organizar a resposta, use o STAR: Situação (o contexto), Tarefa (seu papel), Ação (o que você fez) e Resultado (o que melhorou). Em um a dois minutos você responde completo, sem se perder e sem exagerar.",
      "Prepare três histórias suas antes da entrevista — um problema que resolveu, um trabalho em equipe e um aprendizado difícil — e adapte conforme a pergunta. E lembre: você também está avaliando a empresa. Perguntar sobre a equipe e os desafios da vaga mostra interesse de verdade.",
    ],
    keyPoints: [
      "Exemplo real convence mais que adjetivo",
      "STAR: Situação, Tarefa, Ação, Resultado",
      "Prepare três histórias e adapte às perguntas",
      "Faça perguntas: você também avalia a empresa",
    ],
    example: {
      weak: "“Sou proativo, organizado e trabalho bem em equipe.”",
      strong: "“No hospital onde eu trabalhava, a escala vivia com furos. Eu montei uma planilha de trocas e, em dois meses, as faltas caíram pela metade.”",
    },
    model: "“Uma situação que mostra isso: [contexto]. Meu papel era [tarefa]. Eu fiz [ação] e o resultado foi [resultado].”",
    mistake: "Responder só com qualidades genéricas, sem nenhum exemplo concreto.",
    quiz: {
      question: "Na estrutura STAR, o que fecha a resposta?",
      options: ["A Situação", "O Resultado do que você fez", "Um elogio à empresa"],
      answer: 1,
      explanation: "O resultado prova o valor da sua ação e fecha a história com impacto.",
    },
  },
  "c3-a6": {
    objective: "Criar um plano contínuo de evolução da sua comunicação profissional.",
    paragraphs: [
      "Comunicação não é dom, é repertório construído. Quem fala bem hoje já falou mal um dia — a diferença é que praticou com método: observou bons comunicadores, treinou em situações reais pequenas e pediu retorno sobre o que fez.",
      "Monte seu plano com metas pequenas e frequentes: apresentar um ponto na reunião da semana, gravar um áudio de um minuto por dia, pedir feedback a uma pessoa de confiança por mês. Pequeno e constante vence intenso e raro — vale para oratória como vale para qualquer habilidade.",
      "Registre sua evolução: guarde gravações, anote o que funcionou e revise a cada mês. Quando surgir uma oportunidade maior — apresentar um projeto, liderar uma reunião, fazer uma entrevista — você não vai começar do zero: vai colher o que plantou.",
    ],
    keyPoints: [
      "Comunicação se constrói com prática e método",
      "Metas pequenas e frequentes, toda semana",
      "Peça feedback a quem você confia",
      "Registre e revise sua evolução todo mês",
    ],
    example: {
      weak: "“Um dia, quando eu tiver tempo, faço um curso completo e resolvo isso.”",
      strong: "“Toda semana vou apresentar um ponto na reunião e gravar um áudio de um minuto para revisar.”",
    },
    model: "Meu plano: [prática semanal] + [gravação para revisar] + [feedback mensal]. Revisão no dia [data].",
    mistake: "Esperar a grande oportunidade para começar a treinar.",
    quiz: {
      question: "Qual plano de evolução funciona melhor?",
      options: [
        "Treinar intensamente uma vez por ano",
        "Práticas pequenas e frequentes, com registro e feedback",
        "Só assistir vídeos de grandes oradores",
      ],
      answer: 1,
      explanation: "Constância com registro e retorno constrói habilidade de verdade.",
    },
  },

  // ---------- Curso 4: Voz, corpo e presença ----------
  "c4-a1": {
    objective: "Respirar e projetar a voz sem gritar nem forçar a garganta.",
    paragraphs: [
      "A voz nasce do ar. Quando a respiração é curta e alta — só no peito — a voz sai fraca, a frase acaba no meio e a garganta força para compensar. Respirar usando o abdômen, como quando você está relaxado, dá sustentação para falar frases inteiras com volume confortável.",
      "Projetar a voz não é gritar: é direcionar. Imagine que sua voz precisa chegar, com clareza, até a última pessoa da sala. Fale para ela, não para o chão nem para os slides. Articular bem as palavras aumenta mais a compreensão do que simplesmente aumentar o volume.",
      "Cuide do instrumento: hidrate-se, evite pigarrear com força, aqueça a voz antes de falar muito — bocejar, fazer “mmm” deslizando do grave ao agudo e ler um parágrafo em voz alta já preparam. Dor ou rouquidão frequente merecem avaliação de um profissional de saúde.",
    ],
    keyPoints: [
      "Respiração abdominal sustenta a frase inteira",
      "Projetar é direcionar a voz, não gritar",
      "Articulação clara vale mais que volume alto",
      "Água e aquecimento vocal antes de falar muito",
    ],
    example: {
      weak: "Falar olhando para os slides, com a voz caindo no fim de cada frase.",
      strong: "Olhar para a última fileira, respirar antes da frase e manter a energia até a última palavra.",
    },
    model: "Exercício: inspire contando até 4, solte o ar falando “ssss” contando até 8. Repita 5 vezes antes de apresentar.",
    mistake: "Forçar a garganta para falar alto em vez de respirar e articular melhor.",
    quiz: {
      question: "Projetar a voz significa:",
      options: ["Gritar para todo mundo ouvir", "Direcionar a voz com respiração e articulação claras", "Falar o mais rápido possível"],
      answer: 1,
      explanation: "Projeção é direção e clareza sustentadas pela respiração — sem forçar a garganta.",
    },
  },
  "c4-a2": {
    objective: "Falar com dicção clara e reduzir os vícios de linguagem que enfraquecem sua fala.",
    paragraphs: [
      "Dicção é a clareza com que cada som sai. Quando a gente fala rápido demais ou “come” o fim das palavras, quem ouve gasta energia decifrando em vez de entender a ideia. Abrir bem a boca, completar as sílabas finais e desacelerar um pouco já muda tudo.",
      "Vícios de linguagem são os sons que preenchem o pensamento: “ééé”, “tipo”, “né?”, “então” repetido, “a gente” em toda frase. Um ou outro é natural; em excesso, passam insegurança e distraem. O antídoto não é se policiar com tensão — é trocar o vício por pausa. Silêncio curto soa como confiança.",
      "Treine com trava-línguas e leitura em voz alta exagerando a articulação por dois minutos ao dia. Grave um áudio de um minuto e conte quantas vezes o vício aparece. Só contar já reduz — o que a gente mede, a gente melhora.",
    ],
    keyPoints: [
      "Complete o fim das palavras; não “coma” sílabas",
      "Troque “ééé/tipo/né?” por pausa curta",
      "Leitura em voz alta com articulação exagerada treina a dicção",
      "Grave, conte os vícios e acompanhe a queda",
    ],
    example: {
      weak: "“Então, tipo, a gente precisa, né, resolver isso aí, ééé, o quanto antes.”",
      strong: "“A gente precisa resolver isso [pausa] o quanto antes.”",
    },
    model: "Trava-língua para aquecer: “O rato roeu a roupa do rei de Roma” — devagar, articulando cada sílaba, depois acelerando.",
    mistake: "Acelerar para parecer confiante e perder a clareza das palavras.",
    quiz: {
      question: "Qual é o melhor substituto para os vícios de linguagem?",
      options: ["Falar mais alto", "Uma pausa curta e silenciosa", "Repetir a frase inteira"],
      answer: 1,
      explanation: "A pausa ocupa o lugar do “ééé” e transmite segurança em vez de hesitação.",
    },
  },
  "c4-a3": {
    objective: "Usar postura, gestos e olhar a favor da sua mensagem — sem parecer um robô.",
    paragraphs: [
      "Antes de você abrir a boca, seu corpo já falou. Postura curvada, braços cruzados e olhar no chão contam uma história de insegurança, mesmo que suas palavras digam o contrário. Pés firmes, ombros soltos e cabeça erguida contam outra: presença.",
      "Gestos bons ilustram a fala: mãos abertas ao apresentar uma ideia, dedos contando os três pontos, um gesto de “pausa” ao mudar de assunto. Gestos ruins distraem: mexer no cabelo, balançar o corpo, brincar com a caneta. A regra é simples — se o gesto não ajuda a ideia, ele compete com ela.",
      "O olhar conecta. Em vez de varrer a sala sem parar em ninguém, olhe para uma pessoa por frase, como numa conversa, e depois mude. Quem é olhado se sente incluído; quem olha com calma transmite segurança. Em câmera, olhe para a lente nos momentos-chave.",
    ],
    keyPoints: [
      "Pés firmes, ombros soltos, cabeça erguida",
      "Gesto bom ilustra a ideia; gesto nervoso distrai",
      "Olhe para uma pessoa por frase, como conversa",
      "Na câmera, momentos-chave olhando para a lente",
    ],
    example: {
      weak: "Braços cruzados, olhar nos slides e balançando de um pé para o outro o tempo todo.",
      strong: "Postura aberta, mãos acompanhando os pontos da fala e olhar passeando pelas pessoas.",
    },
    model: "Ao anunciar “são três pontos”, mostre três dedos. O corpo reforça a estrutura e a plateia guarda melhor.",
    mistake: "Decorar gestos ensaiados que não combinam com você — naturalidade convence mais.",
    quiz: {
      question: "Qual gesto ajuda sua apresentação?",
      options: [
        "Mexer no cabelo enquanto fala",
        "Contar os pontos nos dedos ao anunciá-los",
        "Cruzar os braços para se proteger",
      ],
      answer: 1,
      explanation: "Gestos que ilustram a estrutura reforçam a mensagem e a memória da plateia.",
    },
  },
  "c4-a4": {
    objective: "Contar histórias curtas que fazem a plateia lembrar da sua mensagem.",
    paragraphs: [
      "Ninguém lembra de uma lista de tópicos, mas todo mundo lembra de uma história. Histórias grudam porque têm gente, conflito e mudança — nosso cérebro guarda narrativas muito melhor do que guarda abstrações. É por isso que os grandes comunicadores ensinam contando casos.",
      "Uma história curta de apresentação tem quatro tempos: cenário (onde e quem), conflito (o problema que apareceu), virada (o que foi feito) e lição (o que isso ensina). Dois minutos bastam. Detalhes concretos — um nome, um horário, uma frase que alguém disse — fazem a cena aparecer na cabeça de quem ouve.",
      "Use histórias para abrir, ilustrar um ponto ou fechar com emoção, sempre ligando de volta à sua ideia central: “conto isso porque…”. História sem ligação vira entretenimento solto; história ligada vira argumento que ninguém esquece.",
    ],
    keyPoints: [
      "Cenário, conflito, virada e lição",
      "Detalhes concretos fazem a cena aparecer",
      "Dois minutos bastam para uma boa história",
      "Sempre ligue a história à ideia central",
    ],
    example: {
      weak: "“Comunicação é muito importante no atendimento, todo mundo sabe disso.”",
      strong: "“Na terça passada, uma paciente chegou chorando porque ninguém tinha explicado o exame. Em dois minutos de conversa, ela se acalmou. É isso que comunicação faz.”",
    },
    model: "“Uma vez, [cenário]. Aconteceu [conflito]. Eu fiz [virada]. E aprendi que [lição ligada à sua mensagem].”",
    mistake: "Contar uma história longa e divertida que não tem relação com o tema.",
    quiz: {
      question: "Quais são os quatro tempos de uma história curta?",
      options: [
        "Início, meio, fim e agradecimento",
        "Cenário, conflito, virada e lição",
        "Pergunta, resposta, piada e conclusão",
      ],
      answer: 1,
      explanation: "Cenário situa, conflito prende, virada resolve e lição conecta com a mensagem.",
    },
  },
  "c4-a5": {
    objective: "Improvisar com estrutura quando o tema ou a pergunta pegam você de surpresa.",
    paragraphs: [
      "Improviso não é dom de quem “nasceu falando bem”: é estrutura aplicada sob pressão. Quando surge um tema inesperado, o cérebro trava porque tenta achar a resposta perfeita. A saída é usar um molde pronto e preencher com o que você sabe.",
      "O molde mais versátil é o PREP, que você já viu nas perguntas: Ponto (sua posição em uma frase), Razão (por que), Exemplo (um caso) e Ponto de novo. Serve para opinião em reunião, resposta em entrevista e tema sorteado em treinamento. Outro molde útil é passado–presente–futuro: como era, como está, para onde vai.",
      "Treine improvisando um minuto por dia sobre temas sorteados — um objeto da mesa, uma notícia, uma palavra qualquer. No começo sai travado mesmo. Com semanas de treino, você percebe que sempre tem algo a dizer: faltava estrutura, não conteúdo.",
    ],
    keyPoints: [
      "Improviso é estrutura sob pressão, não dom",
      "PREP serve para opinião, pergunta e tema surpresa",
      "Passado–presente–futuro organiza qualquer tema",
      "Um minuto de improviso por dia destrava",
    ],
    example: {
      weak: "“Ah… então… é uma pergunta difícil, né… depende muito…” (e o tempo acaba)",
      strong: "“Minha posição é que vale a pena. Porque economiza tempo da equipe. No mês passado, por exemplo, cortamos duas reuniões. Então, sim, vale a pena.”",
    },
    model: "Tema surpresa? Respire, escolha sua posição e siga: Ponto → Razão → Exemplo → Ponto.",
    mistake: "Esperar a ideia perfeita em silêncio em vez de começar com uma posição simples.",
    quiz: {
      question: "Ao receber um tema inesperado, o primeiro passo é:",
      options: [
        "Pedir desculpas e passar a vez",
        "Escolher uma posição e estruturar com o PREP",
        "Falar de outro assunto que você domina",
      ],
      answer: 1,
      explanation: "Uma posição simples com estrutura vence o branco — perfeição não é requisito.",
    },
  },
  "c4-a6": {
    objective: "Falar bem para a câmera e em reuniões online, onde a presença muda de regras.",
    paragraphs: [
      "Na câmera, você perde metade dos sinais: não vê a plateia inteira, o olhar não encontra o outro e qualquer distração vira tela dividida. Por isso, falar online pede ajustes próprios — e quem domina isso se destaca em reunião, aula, entrevista e vídeo.",
      "O básico que muda tudo: câmera na altura dos olhos, luz de frente (janela ou luminária), fundo limpo, microfone perto da boca e enquadramento do peito para cima. Olhe para a lente quando fizer a afirmação importante, como se falasse com uma pessoa só — porque, do outro lado, é uma pessoa só que assiste.",
      "A energia precisa ser um pouco maior que a presencial, porque a tela achata a expressão: sorria ao começar, varie mais a entonação, faça pausas para as pessoas reagirem e confirme entendimento (“faz sentido até aqui?”). E grave vídeos curtos de treino: rever-se na tela é o caminho mais rápido para ajustar postura, olhar e ritmo.",
    ],
    keyPoints: [
      "Câmera na altura dos olhos, luz de frente, fundo limpo",
      "Afirmações importantes olhando para a lente",
      "Energia um pouco maior: a tela achata a expressão",
      "Pause e confirme se estão acompanhando",
    ],
    example: {
      weak: "Câmera de baixo para cima, contraluz da janela, olhando para a própria imagem o tempo todo.",
      strong: "Olhos na altura da lente, rosto iluminado, olhar para a câmera nos pontos-chave e pausas para reação.",
    },
    model: "Antes de entrar: câmera na altura dos olhos → luz de frente → teste de áudio → primeira frase olhando para a lente.",
    mistake: "Falar para a sua própria imagem na tela em vez de olhar para a lente.",
    quiz: {
      question: "Numa reunião online, onde olhar ao fazer a afirmação principal?",
      options: ["Para a sua própria imagem", "Para a lente da câmera", "Para os slides o tempo todo"],
      answer: 1,
      explanation: "Olhar para a lente cria, do outro lado, a sensação de contato visual direto.",
    },
  },
};
