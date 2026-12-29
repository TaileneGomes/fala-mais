import { useEffect, useRef, useState } from "react";
import { Mic, MicOff, RotateCcw, Timer, Volume2 } from "lucide-react";
import { loadPracticeStats, recordPractice } from "../lib/storage.js";

const defaultPrompt =
  "Apresente uma ideia que você considera importante em até um minuto. Explique o que é, por que importa e qual benefício ela pode trazer.";

const selfCheckItems = [
  "Apresentei uma ideia principal clara",
  "Organizei em começo, desenvolvimento e conclusão",
  "Fiz pausas sem pressa",
];

export default function Practice({ context }) {
  const [seconds, setSeconds] = useState(60);
  const [running, setRunning] = useState(false);
  const [recording, setRecording] = useState(false);
  const [recordingUrl, setRecordingUrl] = useState("");
  const [error, setError] = useState("");
  const [practiceCount, setPracticeCount] = useState(() => loadPracticeStats().count);
  const [selfCheck, setSelfCheck] = useState(() => selfCheckItems.map(() => false));
  const recorderRef = useRef(null);
  const chunksRef = useRef([]);
  const recordingUrlRef = useRef("");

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

  // O tempo acabou: encerra a gravação junto, sem deixar o microfone aberto.
  useEffect(() => {
    if (seconds === 0 && recorderRef.current?.state === "recording") {
      recorderRef.current.stop();
      setRecording(false);
    }
  }, [seconds]);

  function resetTimer() { setRunning(false); setSeconds(60); }

  async function toggleRecording() {
    setError("");
    if (recording && recorderRef.current) {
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
      };
      recorder.onerror = () => setError("Não foi possível concluir a gravação. Tente novamente.");
      recorderRef.current = recorder;
      recorder.start();
      setRecording(true);
      // Cronômetro e gravação começam juntos: um toque só.
      setSeconds(60);
      setRunning(true);
    } catch {
      setError("Não foi possível acessar o microfone. Verifique a permissão do navegador.");
    }
  }

  useEffect(() => () => {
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
          <div className="practice-step">{context ? "EXERCÍCIO DA AULA" : "DESAFIO DO DIA"} <span>·</span> CLAREZA E OBJETIVIDADE</div>
          <h2>{title}</h2>
          <p className="practice-instruction">{promptText}</p>
          <div className="timer-panel"><Timer size={19} /><span className="timer-value">{minutes}:{secs}</span><span className="timer-label">tempo de fala</span></div>
          <div className="timer-actions"><button className="button-primary" onClick={() => setRunning((value) => seconds > 0 && !value)}>{running ? "Pausar cronômetro" : "Iniciar cronômetro"}</button><button className="icon-button" onClick={resetTimer} aria-label="Reiniciar cronômetro"><RotateCcw size={18} /></button></div>
          <div className="recording-divider" />
          <div className="recording-heading"><div><h3>Grave sua resposta</h3><p>Ao começar a gravar, o cronômetro de 60 segundos inicia junto.</p></div><div className="mic-bubble"><Mic size={20} /></div></div>
          <button className={`record-button ${recording ? "is-recording" : ""}`} onClick={toggleRecording}><span className="record-dot" />{recording ? "Finalizar gravação" : "Começar gravação"}</button>
          {error && <p className="error-message" role="alert">{error}</p>}
          {recordingUrl && (
            <>
              <div className="audio-result"><Volume2 size={17} /><span>Gravação concluída</span><audio controls src={recordingUrl}>Seu navegador não suporta áudio.</audio></div>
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
          <p className="privacy-note">Nesta versão, o áudio fica apenas temporariamente no navegador. Ele não é enviado para um servidor.</p>
        </section>
        <aside className="practice-side">
          <div className="card tips-card"><h3>O que observar</h3><ul><li>Apresente uma ideia principal.</li><li>Organize sua fala em começo, desenvolvimento e conclusão.</li><li>Prefira frases diretas.</li><li>Faça pausas sem pressa.</li></ul></div>
          <div className="coach-mini"><div className="coach-mini-icon"><MicOff size={18} /></div><strong>Uma dica importante</strong><p>Não tente falar perfeitamente. Primeiro, concentre-se em transmitir uma mensagem compreensível.</p></div>
        </aside>
      </div>
    </>
  );
}
