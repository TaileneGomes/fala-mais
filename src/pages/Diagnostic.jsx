import { useState } from "react";
import { ArrowRight, Compass } from "lucide-react";
import { loadDiagnostic, saveDiagnostic } from "../lib/storage.js";

const questions = [
  {
    text: "O que mais te trava ao falar?",
    options: [
      { label: "Timidez e medo de julgamento", course: 1 },
      { label: "Nervosismo em apresentações", course: 2 },
      { label: "Me expressar no trabalho e em reuniões", course: 3 },
      { label: "Voz, dicção e presença", course: 4 },
    ],
  },
  {
    text: "Qual situação você quer dominar primeiro?",
    options: [
      { label: "Conversas do dia a dia com clareza", course: 1 },
      { label: "Falar para uma plateia", course: 2 },
      { label: "Entrevista de emprego", course: 3 },
      { label: "Gravar vídeos e falar na câmera", course: 4 },
    ],
  },
  {
    text: "Como você avalia sua comunicação hoje?",
    options: [
      { label: "Travo e evito falar", course: 1 },
      { label: "Falo, mas fico muito nervoso(a)", course: 2 },
      { label: "Me viro, mas quero me destacar no trabalho", course: 3 },
      { label: "Falo bem, quero refinar voz e presença", course: 4 },
    ],
  },
  {
    text: "O que as pessoas mais notam na sua fala?",
    options: [
      { label: "Ideias confusas ou enroladas", course: 1 },
      { label: "Pressa e falta de pausas", course: 2 },
      { label: "Pouca firmeza ao defender ideias", course: 3 },
      { label: "Vícios de linguagem (né, tipo…)", course: 4 },
    ],
  },
  {
    text: "Seu objetivo nos próximos 30 dias é:",
    options: [
      { label: "Criar coragem e base para me comunicar", course: 1 },
      { label: "Fazer uma apresentação com confiança", course: 2 },
      { label: "Crescer profissionalmente", course: 3 },
      { label: "Ter presença e voz marcantes", course: 4 },
    ],
  },
];

const recommendations = {
  1: { title: "Comece a se comunicar melhor", text: "Sua base primeiro: clareza, escuta e organização das ideias. Depois avance para a Trilha de 21 dias." },
  2: { title: "Fale em público com confiança", text: "Estrutura, abertura forte e controle do nervosismo para apresentações. Combine com o Simulador." },
  3: { title: "Comunicação no trabalho", text: "Reuniões, defesa de ideias, feedback e entrevistas. Treine no Simulador, cenário entrevista." },
  4: { title: "Voz, corpo e presença", text: "Respiração, dicção, linguagem corporal e câmera. Use o feedback da fala para medir os vícios." },
};

export default function Diagnostic({ onNavigate }) {
  const [answers, setAnswers] = useState([]);
  const [result, setResult] = useState(() => loadDiagnostic()?.course || null);
  const current = questions[answers.length];

  function choose(course) {
    const next = [...answers, course];
    if (next.length < questions.length) {
      setAnswers(next);
      return;
    }
    const counts = next.reduce((acc, item) => ({ ...acc, [item]: (acc[item] || 0) + 1 }), {});
    const winner = Number(Object.entries(counts).sort((a, b) => b[1] - a[1])[0][0]);
    saveDiagnostic({ course: winner, answers: next });
    setResult(winner);
  }

  function restart() {
    setAnswers([]);
    setResult(null);
  }

  if (result) {
    const recommendation = recommendations[result];
    return (
      <div className="course-learning">
        <div className="learning-header">
          <span className="eyebrow">SEU DIAGNÓSTICO</span>
          <h1>Comece por: {recommendation.title}</h1>
          <p>{recommendation.text}</p>
        </div>
        <section className="card simulator-card">
          <p className="subheading">Essa recomendação fica salva no seu aparelho e você pode refazer o diagnóstico quando quiser.</p>
          <div className="simulator-actions">
            <button type="button" className="button-primary" onClick={() => onNavigate("courses")}>
              Ir para os cursos <ArrowRight size={16} />
            </button>
            <button type="button" className="button-secondary" onClick={restart}>
              Refazer diagnóstico
            </button>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="course-learning">
      <div className="learning-header">
        <span className="eyebrow">DIAGNÓSTICO INICIAL · {answers.length + 1} DE {questions.length}</span>
        <h1><Compass size={28} /> Por onde começar?</h1>
        <p>Responda 5 perguntas rápidas e receba a recomendação de curso para o seu momento.</p>
      </div>
      <section className="card simulator-card">
        <p className="simulator-question">{current.text}</p>
        <div className="diagnostic-options">
          {current.options.map((option) => (
            <button key={option.label} type="button" className="quiz-option" onClick={() => choose(option.course)}>
              {option.label}
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
