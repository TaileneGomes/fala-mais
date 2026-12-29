// Análise da fala a partir da transcrição (Web Speech API do navegador).
// Funções puras, sem depender da tela, para poder testar isolado.

// Vícios de linguagem mais comuns em português falado.
// "então", "aí" e "assim" só contam quando aparecem muito, porque também
// têm uso legítimo — por isso ficam numa lista separada de "observar".
const FILLERS = ["né", "tipo", "sabe", "hum", "ééé", "eh", "ah", "basicamente", "literalmente", "enfim"];
const WATCH_WORDS = ["então", "aí", "assim"];

function normalize(text) {
  return text
    .toLowerCase()
    .replace(/[.,!?;:()"“”'’]/g, " ")
    .split(/\s+/)
    .filter(Boolean);
}

function countWords(words, targets) {
  const counts = {};
  for (const word of words) {
    if (targets.includes(word)) counts[word] = (counts[word] || 0) + 1;
  }
  return Object.entries(counts)
    .map(([word, count]) => ({ word, count }))
    .sort((a, b) => b.count - a.count);
}

/**
 * Analisa uma prática.
 * @param {string} transcript texto transcrito da fala
 * @param {number} durationSeconds duração da gravação em segundos
 * @param {number} longPauses pausas longas detectadas entre trechos
 */
export function analyzeSpeech(transcript, durationSeconds, longPauses = 0) {
  const words = normalize(transcript || "");
  const wordCount = words.length;
  const minutes = Math.max(durationSeconds, 1) / 60;
  const wordsPerMinute = wordCount ? Math.round(wordCount / minutes) : 0;

  const fillers = countWords(words, FILLERS);
  const fillerTotal = fillers.reduce((sum, item) => sum + item.count, 0);
  const fillersPerMinute = Math.round((fillerTotal / minutes) * 10) / 10;
  const watchWords = countWords(words, WATCH_WORDS).filter((item) => item.count >= 3);

  const sentences = (transcript || "").split(/[.!?]+/).filter((part) => part.trim().length > 0).length;
  const wordsPerSentence = sentences ? Math.round(wordCount / sentences) : wordCount;

  // Palavras repetidas em sequência ("eu eu", "a a") indicam travadas.
  let repeated = 0;
  for (let i = 1; i < words.length; i++) {
    if (words[i] === words[i - 1] && words[i].length > 1) repeated++;
  }

  const tips = [];
  if (!wordCount) {
    tips.push("Não consegui transcrever sua fala. Tente de novo num lugar mais silencioso, falando perto do microfone.");
  } else {
    if (wordsPerMinute > 175) {
      tips.push(`Ritmo acelerado (${wordsPerMinute} palavras/min). Tente pausar entre as ideias para a plateia acompanhar.`);
    } else if (wordsPerMinute < 100 && durationSeconds >= 20) {
      tips.push(`Ritmo bem pausado (${wordsPerMinute} palavras/min). Se foi de propósito, ótimo; senão, tente ligar mais as frases.`);
    } else {
      tips.push(`Ritmo confortável (${wordsPerMinute} palavras/min) — dentro da faixa boa para apresentações.`);
    }

    if (fillerTotal === 0) {
      tips.push("Nenhum vício de linguagem detectado. Excelente!");
    } else if (fillersPerMinute >= 6) {
      const top = fillers[0];
      tips.push(`Muitos vícios de linguagem (${fillerTotal}, principalmente “${top.word}”). Troque por pausas curtas e silenciosas.`);
    } else {
      const list = fillers.map((item) => `“${item.word}” ${item.count}x`).join(", ");
      tips.push(`Vícios de linguagem: ${list}. Poucos — troque por pausa quando perceber.`);
    }

    if (watchWords.length) {
      const list = watchWords.map((item) => `“${item.word}” ${item.count}x`).join(", ");
      tips.push(`Palavras de apoio repetidas: ${list}. Varie as transições entre ideias.`);
    }

    if (repeated >= 2) {
      tips.push(`Você repetiu palavras em sequência ${repeated} vezes — sinal de travada. Pause e retome pela ideia, sem pressa.`);
    }

    if (wordsPerSentence > 28) {
      tips.push(`Frases longas (média de ${wordsPerSentence} palavras). Frases mais curtas são mais fáceis de acompanhar.`);
    }

    if (longPauses >= 3) {
      tips.push(`Foram ${longPauses} pausas longas. Pausa é boa para destacar ideias; se foram travadas, o roteiro em tópicos ajuda.`);
    }
  }

  return {
    wordCount,
    durationSeconds: Math.round(durationSeconds),
    wordsPerMinute,
    fillers,
    fillerTotal,
    fillersPerMinute,
    watchWords,
    repeated,
    longPauses,
    wordsPerSentence,
    tips,
  };
}
