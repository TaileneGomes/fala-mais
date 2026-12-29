import { useState } from "react";
import { CheckCircle2, Flame, Lock, Mic2, RotateCcw } from "lucide-react";
import { trailDays } from "../data/trailData.js";
import { completeTrailDay, loadTrail, resetTrail, trailStreak } from "../lib/storage.js";

export default function Trail({ onPractice }) {
  const [trail, setTrail] = useState(loadTrail);
  const doneCount = Object.keys(trail.done).length;
  const currentDay = trailDays.findIndex((_, index) => !trail.done[index + 1]) + 1;
  const streak = trailStreak(trail);
  const finished = doneCount === trailDays.length;

  function markDone(day) {
    setTrail({ ...completeTrailDay(day) });
  }

  return (
    <>
      <div className="page-title-row">
        <div>
          <p className="eyebrow">UM DESAFIO POR DIA</p>
          <h1>Trilha de 21 dias</h1>
          <p className="subheading">Desafios curtos e progressivos: do destravar a voz até o dia do palco.</p>
        </div>
        <span className="tag">
          <Flame size={15} /> {streak} {streak === 1 ? "DIA" : "DIAS"} SEGUIDOS
        </span>
      </div>

      <section className="card trail-progress">
        <div className="progress-meta">
          <span>{doneCount} de {trailDays.length} dias concluídos</span>
          <strong>{Math.round((doneCount / trailDays.length) * 100)}%</strong>
        </div>
        <div className="progress-track">
          <div className="progress-fill" style={{ width: `${(doneCount / trailDays.length) * 100}%` }} />
        </div>
        {finished && <p className="trail-finished">Trilha completa! Você falou por 21 dias seguidos de desafios. Que tal recomeçar mirando um ritmo melhor?</p>}
      </section>

      <div className="trail-grid">
        {trailDays.map((item, index) => {
          const day = index + 1;
          const done = Boolean(trail.done[day]);
          const isCurrent = day === currentDay && !finished;
          const locked = !done && !isCurrent;
          return (
            <article key={day} className={`trail-day card ${done ? "is-done" : ""} ${isCurrent ? "is-current" : ""}`}>
              <div className="trail-day-head">
                <span className="trail-day-number">Dia {day}</span>
                {done ? <CheckCircle2 size={19} /> : locked ? <Lock size={16} /> : <Flame size={18} />}
              </div>
              <h2>{item.title}</h2>
              <p>{item.task}</p>
              {isCurrent && (
                <div className="trail-actions">
                  <button
                    type="button"
                    className="button-primary compact"
                    onClick={() =>
                      onPractice({
                        title: `Dia ${day}: ${item.title}`,
                        prompt: item.task,
                        source: "TRILHA DE 21 DIAS",
                      })
                    }
                  >
                    <Mic2 size={15} /> Fazer gravando
                  </button>
                  <button type="button" className="button-secondary compact" onClick={() => markDone(day)}>
                    Já fiz — concluir
                  </button>
                </div>
              )}
            </article>
          );
        })}
      </div>

      {doneCount > 0 && (
        <button
          type="button"
          className="button-secondary"
          onClick={() => {
            if (window.confirm("Recomeçar a trilha do zero? O progresso atual será apagado deste aparelho.")) {
              setTrail({ ...resetTrail() });
            }
          }}
        >
          <RotateCcw size={16} /> Recomeçar trilha
        </button>
      )}
    </>
  );
}
