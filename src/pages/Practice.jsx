import { useEffect, useRef, useState } from "react";
import { Gauge, Mic, MicOff, RotateCcw, Timer, Volume2 } from "lucide-react";
import {
  loadPracticeHistory,
  loadPracticeStats,
  recordPractice,
  savePracticeAnalysis,
} from "../lib/storage.js";
import { analyzeSpeech } from "../lib/speechAnalysis.js";

const defaultPrompt =
  "Apresente uma ideia que você considera importante em até um minuto. Explique o que é, por que importa e qual benefício ela pode trazer.";

const selfCheckItems = [
  "Apresentei uma ideia principal clara",
  "Organizei em começo, desenvolvimento e conclusão",
  "Fiz pausas sem pressa",
];

function getSpeechRecognition() {
  if (typeof window === "undefined") return null;
  return window.SpeechRecognition || window.webkitSpeechRecognition || null;
}

export default function Practice({ context }) {
  const [seconds, setSeconds] = useState(60);
  const [running, setRunning] = useState(false);
  const [recording, setRecording] = useState(false);
  const [recordingUrl, setRecordingUrl] = useState("");
  const [error, setError] = useState("");
  const [practiceCount, setPracticeCount] = useState(() => loadPracticeStats().count);
  const [selfCheck, setSelfCheck] = useState(() => selfCheckItems.map(() => false));
  const [transcript, setTranscript] = useState("");
  const [analysis, setAnalysis] = useState(null);
  const [history, setHistory] = useState(loadPracticeHistory);
  const [speechNote, setSpeechNote] = useState("");

  const recorderRef = useRef(null);
  const chunksRef = useRef([]);
  const recordingUrlRef = useRef("");
  const recognitionRef = useRef(null);
  const wantRecognitionRef = useRef(false);
  const finalTranscriptRef = useRef("");
  const lastResultAtRef = useRef(0);
  const longPausesRef = useRef(0);
  const startedAtRef = useRef(0);

  const speechSupported = Boolean(getSpeechRecognition());
  const title = context?.title || "Uma ideia em 60 segundos";
  const promptText = context?.prompt || defaultPrompt;

  useEffect(() => {
    if (!running || seconds <= 0) return undefined;
    const timer = window.setInterval(() => setSeconds((current) => {
      if (current <= 1) { setRunning(false); return 0; }
      return current - 1;
    }), 1000);
    return () => window.clearInterval(timer);
  }, [running, seconds]);

  // O tempo acabou: encerra gravação e transcrição junto.
  useEffect(() => {
    if (seconds === 0 && recorderRef.current?.state === "recording") {
      stopRecognition();
      recorderRef.current.stop();
      setRecording(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [seconds]);

  function resetTimer() { setRunning(false); setSeconds(60); }

  function startRecognition() {
    const Recognition = getSpeechRecognition();
    if (!Recognition) return;
    const recognition = new Recognition();
    recognition.lang = "pt-BR";
    recognition.continuous = true;
    recognition.interimResults = true;

    recognition.onresult = (event) => {
      let interim = "";
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const result = event.results[i];
        const text = result[0].transcript;
        if (result.isFinal) {
          const now = Date.now();
          if (lastResultAtRef.current && now - lastResultAtRef.current > 3000) {
            longPausesRef.current += 1;
          }
          lastResultAtRef.current = now;
          finalTranscriptRef.current = `${finalTranscriptRef.current} ${text}`.trim();
        } else {
          interim += text;
        }
      }
      setTranscript(`${finalTranscriptRef.current} ${interim}`.trim());
    };

    recognition.onerror = (event) => {
      if (event.error === "not-allowed" || event.error === "service-not-allowed") {
        setSpeechNote("A transcrição não foi autorizada neste navegador. A gravação continua funcionando normalmente.");
        wantRecognitionRef.current = false;
      }
      // "no-speech" e "aborted" são comuns em pausas: o onend reinicia.
    };

    recognition.onend = () => {
      // O Chrome encerra o reconhecimento em pausas longas; reinicia
      // enquanto a gravação estiver ativa.
      if (wantRecognitionRef.current) {
        window.setTimeout(() => {
          if (!wantRecognitionRef.current) return;
          try { recognition.start(); } catch { /* já reiniciado */ }
        }, 250);
      }
    };

    recognitionRef.current = recognition;
    wantRecognitionRef.current = true;
    try { recognition.start(); } catch { /* já iniciado */ }
  }

  function stopRecognition() {
    wantRecognitionRef.current = false;
    try { recognitionRef.current?.stop(); } catch { /* já parado */ }
  }

  async function toggleRecording() {
    setError("");
    if (recording && recorderRef.current) {
      stopRecognition();
      recorderRef.current.stop();
      setRecording(false);
      setRunning(false);
      return;
    }
    if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) {
      setError("Seu navegador não oferece suporte à gravação de áudio.");
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      chunksRef.current = [];
      finalTranscriptRef.current = "";
      lastResultAtRef.current = 0;
      longPausesRef.current = 0;
      setTranscript("");
      setAnalysis(null);
      setSpeechNote("");
      recorder.ondataavailable = (event) => { if (event.data.size > 0) chunksRef.current.push(event.data); };
      recorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: recorder.mimeType || "audio/webm" });
        if (recordingUrlRef.current) URL.revokeObjectURL(recordingUrlRef.current);
        const url = URL.createObjectURL(blob);
        recordingUrlRef.current = url;
        setRecordingUrl(url);
        setSelfCheck(selfCheckItems.map(() => false));
        setPracticeCount(recordPractice().count);
        stream.getTracks().forEach((track) => track.stop());

        // Feedback da fala: analisa a transcrição (só métricas são salvas).
        const duration = Math.min((Date.now() - startedAtRef.current) / 1000, 65);
        const result = analyzeSpeech(finalTranscriptRef.current, duration, longPausesRef.current);
        setAnalysis(result);
        if (result.wordCount > 0) setHistory(savePracticeAnalysis(result));
      };
      recorder.onerror = () => setError("Não foi possível concluir a gravação. Tente novamente.");
      recorderRef.current = recorder;
      recorder.start();
      startedAtRef.current = Date.now();
      startRecognition();
      setRecording(true);
      // Cronômetro e gravação começam juntos: um toque só.
      setSeconds(60);
      setRunning(true);
    } catch {
      setError("Não foi possível acessar o microfone. Verifique a permissão do navegador.");
    }
  }

  useEffect(() => () => {
    wantRecognitionRef.current = false;
    try { recognitionRef.current?.stop(); } catch { /* já parado */ }
    if (recordingUrlRef.current) URL.revokeObjectURL(recordingUrlRef.current);
    if (recorderRef.current?.state === "recording") recorderRef.current.stop();
  }, []);

  const minutes = String(Math.floor(seconds / 60)).padStart(2, "0");
  const secs = String(seconds % 60).padStart(2, "0");
  const checkedCount = selfCheck.filter(Boolean).length;

  return (
    <>
      <div className="page-title-row"><div><p className="eyebrow">PRÁTICA INTENCIONAL</p><h1>Hora de praticar</h1><p className="subheading">A evolução acontece quando você transforma conhecimento em ação.</p></div><span className="tag">{practiceCount} {practiceCount === 1 ? "PRÁTICA" : "PRÁTICAS"}</span></div>
      <div className="practice-layout">
        <section className="practice-main card">
          <div className="practice-step">{context?.source || (context ? "EXERCÍCIO DA AULA" : "DESAFIO DO DIA")} <span>·</span> CLAREZA E OBJETIVIDADE</div>
          <h2>{title}</h2>
          <p className="practice-instruction">{promptText}</p>
          <div className="timer-panel"><Timer size={19} /><span className="timer-value">{minutes}:{secs}</span><span className="timer-label">tempo de fala</span></div>
          <div className="timer-actions"><button className="button-primary" onClick={() => setRunning((value) => seconds > 0 && !value)}>{running ? "Pausar cronômetro" : "Iniciar cronômetro"}</button><button className="icon-button" onClick={resetTimer} aria-label="Reiniciar cronômetro"><RotateCcw size={18} /></button></div>
          <div className="recording-divider" />
          <div className="recording-heading"><div><h3>Grave sua resposta</h3><p>Ao começar a gravar, o cronômetro de 60 segundos inicia junto{speechSupported ? " e sua fala é transcrita para o feedback" : ""}.</p></div><div className="mic-bubble"><Mic size={20} /></div></div>
          <button className={`record-button ${recording ? "is-recording" : ""}`} onClick={toggleRecording}><span className="record-dot" />{recording ? "Finalizar gravação" : "Começar gravação"}</button>
          {error && <p className="error-message" role="alert">{error}</p>}
          {!speechSupported && (
            <p className="privacy-note">A transcrição automática não está disponível neste navegador (funciona no Chrome). A gravação e a autoavaliação continuam normalmente.</p>
          )}
          {speechNote && <p className="privacy-note">{speechNote}</p>}
          {(recording || transcript) && speechSupported && (
            <div className="speech-transcript" aria-live="polite">
              <h3>{recording ? "Transcrevendo sua fala…" : "O que você falou"}</h3>
              <p>{transcript || "Comece a falar que o texto aparece aqui."}</p>
            </div>
          )}
          {recordingUrl && (
            <>
              <div className="audio-result"><Volume2 size={17} /><span>Gravação concluída</span><audio controls src={recordingUrl}>Seu navegador não suporta áudio.</audio></div>
              {analysis && speechSupported && (
                <div className="speech-feedback">
                  <h3><Gauge size={18} /> Feedback da sua fala</h3>
                  <div className="speech-metrics">
                    <div><strong>{analysis.wordsPerMinute}</strong><span>palavras/min</span></div>
                    <div><strong>{analysis.wordCount}</strong><span>palavras</span></div>
                    <div><strong>{analysis.fillerTotal}</strong><span>vícios de linguagem</span></div>
                    <div><strong>{analysis.longPauses}</strong><span>pausas longas</span></div>
                  </div>
                  <ul>
                    {analysis.tips.map((tip) => (
                      <li key={tip}>{tip}</li>
                    ))}
                  </ul>
                </div>
              )}
              <div className="tips-card">
                <h3>Autoavaliação rápida ({checkedCount} de {selfCheckItems.length})</h3>
                <ul>
                  {selfCheckItems.map((item, index) => (
                    <li key={item}>
                      <label>
                        <input
                          type="checkbox"
                          checked={selfCheck[index]}
                          onChange={() => setSelfCheck((current) => current.map((value, i) => (i === index ? !value : value)))}
                        />{" "}
                        {item}
                      </label>
                    </li>
                  ))}
                </ul>
              </div>
            </>
          )}
          <p className="privacy-note">A gravação fica temporariamente no seu navegador e o app não salva a transcrição — só as métricas (ritmo e vícios) neste aparelho. A transcrição usa o reconhecimento de voz do navegador; no Chrome, o áudio pode ser processado pelo serviço do Google para virar texto.</p>
        </section>
        <aside className="practice-side">
          <div className="card tips-card"><h3>O que observar</h3><ul><li>Apresente uma ideia principal.</li><li>Organize sua fala em começo, desenvolvimento e conclusão.</li><li>Prefira frases diretas.</li><li>Faça pausas sem pressa.</li></ul></div>
          {history.length > 0 && (
            <div className="card tips-card">
              <h3>Sua evolução</h3>
              {history.length >= 2 && (
                <div className="evolution-chart" aria-label="Gráfico de evolução do ritmo">
                  {[...history].reverse().slice(-10).map((entry) => (
                    <div key={entry.at} className="evolution-bar-wrap" title={`${entry.wordsPerMinute} palavras/min · ${entry.fillerTotal} vícios`}>
                      <div
                        className="evolution-bar"
                        style={{ height: `${Math.min(100, Math.max(8, (entry.wordsPerMinute / 200) * 100))}%` }}
                      />
                      <span>{entry.wordsPerMinute}</span>
                    </div>
                  ))}
                </div>
              )}
              <ul className="speech-history">
                {history.slice(0, 5).map((entry) => (
                  <li key={entry.at}>
                    {new Intl.DateTimeFormat("pt-BR", { day: "2-digit", month: "2-digit" }).format(new Date(entry.at))}
                    {" · "}{entry.wordsPerMinute} palavras/min
                    {" · "}{entry.fillerTotal} {entry.fillerTotal === 1 ? "vício" : "vícios"}
                  </li>
                ))}
              </ul>
            </div>
          )}
          <div className="coach-mini"><div className="coach-mini-icon"><MicOff size={18} /></div><strong>Uma dica importante</strong><p>Não tente falar perfeitamente. Primeiro, concentre-se em transmitir uma mensagem compreensível.</p></div>
        </aside>
      </div>
    </>
  );
}
