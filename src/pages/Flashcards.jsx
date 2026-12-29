import { useMemo, useState } from "react";
import { Check, RefreshCw, Shuffle, X } from "lucide-react";
import { courses } from "../data/mockData.js";
import { lessonDetails } from "../data/lessonDetails.js";

function buildDeck(courseId) {
  return courses
    .filter((course) => courseId === "all" || course.id === Number(courseId))
    .flatMap((course) =>
      course.modules.flatMap((module) =>
        module.lessons.map((lesson) => ({
          id: lesson.id,
          courseTitle: course.title,
          front: lesson.title,
          back: lessonDetails[lesson.id]?.keyPoints || [lesson.content],
        })),
      ),
    );
}

export default function Flashcards() {
  const [courseId, setCourseId] = useState("all");
  const [order, setOrder] = useState(null);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [known, setKnown] = useState(() => new Set());

  const deck = useMemo(() => {
    const base = buildDeck(courseId);
    return order ? order.map((id) => base.find((card) => card.id === id)).filter(Boolean) : base;
  }, [courseId, order]);

  const card = deck[index % Math.max(deck.length, 1)];

  function changeCourse(value) {
    setCourseId(value);
    setOrder(null);
    setIndex(0);
    setFlipped(false);
    setKnown(new Set());
  }

  function shuffle() {
    const ids = buildDeck(courseId).map((item) => item.id);
    for (let i = ids.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [ids[i], ids[j]] = [ids[j], ids[i]];
    }
    setOrder(ids);
    setIndex(0);
    setFlipped(false);
  }

  function answer(remembered) {
    if (remembered) setKnown((current) => new Set(current).add(card.id));
    setFlipped(false);
    setIndex((current) => current + 1);
  }

  return (
    <>
      <div className="page-title-row">
        <div>
          <p className="eyebrow">REVISÃO RÁPIDA</p>
          <h1>Flashcards</h1>
          <p className="subheading">Toque no cartão para revelar os pontos-chave da aula. Dois minutos por dia fixam o conteúdo.</p>
        </div>
        <span className="tag">{known.size} DE {deck.length} DOMINADOS</span>
      </div>

      <div className="flashcard-controls">
        <select value={courseId} onChange={(event) => changeCourse(event.target.value)} aria-label="Filtrar por curso">
          <option value="all">Todos os cursos</option>
          {courses.map((course) => (
            <option key={course.id} value={course.id}>{course.title}</option>
          ))}
        </select>
        <button type="button" className="button-secondary compact" onClick={shuffle}>
          <Shuffle size={15} /> Embaralhar
        </button>
        <button type="button" className="button-secondary compact" onClick={() => changeCourse(courseId)}>
          <RefreshCw size={15} /> Recomeçar
        </button>
      </div>

      {card && (
        <>
          <button type="button" className="flashcard card" onClick={() => setFlipped((value) => !value)}>
            <span className="eyebrow">{card.courseTitle.toUpperCase()}</span>
            {!flipped ? (
              <>
                <h2>{card.front}</h2>
                <p>Quais são os pontos-chave desta aula? Toque para revelar.</p>
              </>
            ) : (
              <ul>
                {card.back.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            )}
          </button>
          <div className="flashcard-actions">
            <button type="button" className="button-secondary" onClick={() => answer(false)}>
              <X size={16} /> Ainda não
            </button>
            <button type="button" className="button-primary" onClick={() => answer(true)}>
              <Check size={16} /> Já sei
            </button>
          </div>
          <p className="privacy-note">Cartão {(index % deck.length) + 1} de {deck.length}.</p>
        </>
      )}
    </>
  );
}
