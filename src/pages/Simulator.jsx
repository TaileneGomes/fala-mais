import { useEffect, useRef, useState } from "react";
import { ArrowLeft, Mic2, RefreshCw, Timer } from "lucide-react";
import { scenarios } from "../data/simulatorData.js";

export default function Simulator({ onPractice }) {
  const [scenario, setScenario] = useState(null);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [thinkSeconds, setThinkSeconds] = useState(0);
  const timerRef = useRef(null);

  useEffect(() => () => window.clearInterval(timerRef.current), []);

  function openScenario(item) {
    setScenario(item);
    setQuestionIndex(Math.floor(Math.random() * item.questions.length));
    setThinkSeconds(0);
    window.clearInterval(timerRef.current);
  }

  function nextQuestion() {
    setQuestionIndex((current) => (current + 1) % scenario.questions.length);
    setThinkSeconds(0);
    window.clearInterval(timerRef.current);
  }

  function startThinking() {
    window.clearInterval(timerRef.current);
    setThinkSeconds(30);
    timerRef.current = window.setInterval(() => {
      setThinkSeconds((current) => {
        if (current <= 1) {
          window.clearInterval(timerRef.current);
          return 0;
        }
        return current - 1;
      });
    }, 1000);
  }

  if (!scenario) {
    return (
      <>
        <div className="page-title-row">
          <div>
            <p className="eyebrow">TREINO DE VIDA REAL</p>
            <h1>Simulador</h1>
            <p className="subheading">Escolha o cenário, receba uma pergunta e responda gravando — com feedback da sua fala no final.</p>
          </div>
        </div>
        <div className="scenario-grid">
          {scenarios.map((item) => (
            <button key={item.id} type="button" className="scenario-card card" onClick={() => openScenario(item)}>
              <h2>{item.title}</h2>
              <p>{item.description}</p>
              <span>{item.questions.length} perguntas</span>
            </button>
          ))}
        </div>
      </>
    );
  }

  const question = scenario.questions[questionIndex];

  return (
    <div className="course-learning">
      <button type="button" className="course-back-button" onClick={() => setScenario(null)}>
        <ArrowLeft size={17} /> Voltar aos cenários
      </button>
      <div className="learning-header">
        <span className="eyebrow">SIMULADOR</span>
        <h1>{scenario.title}</h1>
        <p>{scenario.structure}</p>
      </div>
      <section className="card simulator-card">
        <p className="simulator-question">“{question}”</p>
        <p className="subheading">Você tem até 60 segundos de resposta. Se quiser, use 30 segundos para organizar as ideias antes de gravar.</p>
        <div className="simulator-actions">
          <button type="button" className="button-secondary" onClick={startThinking} disabled={thinkSeconds > 0}>
            <Timer size={17} /> {thinkSeconds > 0 ? `Pensando… ${thinkSeconds}s` : "Pensar 30s"}
          </button>
          <button
            type="button"
            className="button-primary"
            onClick={() =>
              onPractice({
                title: question,
                prompt: `${scenario.structure} Responda em até 60 segundos, como se fosse de verdade.`,
                source: `SIMULADOR · ${scenario.title.toUpperCase()}`,
              })
            }
          >
            <Mic2 size={17} /> Responder gravando
          </button>
          <button type="button" className="button-secondary" onClick={nextQuestion}>
            <RefreshCw size={17} /> Outra pergunta
          </button>
        </div>
      </section>
    </div>
  );
}
