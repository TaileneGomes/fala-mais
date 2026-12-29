
import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Clock3,
  PlayCircle,
  BookOpen,
  CheckCircle2,
  Circle,
  Mic2,
  Target,
  Trophy
} from "lucide-react";

import { courses } from "../data/mockData.js";
import { lessonDetails } from "../data/lessonDetails.js";
import {
  allLessons,
  completedCount,
  courseProgressPercent,
  isLessonDone,
  loadCourseProgress,
  saveCourseProgress,
} from "../lib/storage.js";

export default function Courses({ onPractice }) {
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [selectedLesson, setSelectedLesson] = useState(null);
  const [completed, setCompleted] = useState(loadCourseProgress);

  function getCompletedCount(course) {
    return completedCount(completed, course);
  }

  function getProgress(course) {
    return courseProgressPercent(completed, course);
  }

  function openCourse(course) {
    setSelectedCourse(course);
    setSelectedLesson(null);
  }

  function markComplete() {
    if (!selectedCourse || !selectedLesson) return;

    const lessonId = selectedLesson.id;

    const updated = {
      ...completed,
      [selectedCourse.id]: [
        ...(completed[selectedCourse.id] || []).filter(
          (id) => id !== lessonId
        ),
        lessonId
      ]
    };

    setCompleted(updated);
    saveCourseProgress(updated);

    goToNextLesson();
  }

  function isLessonComplete(course, lesson) {
    return isLessonDone(completed, course, lesson);
  }

  function goToNextLesson() {
    const lessons = allLessons(selectedCourse);
    const currentIndex = lessons.findIndex(
      (lesson) => lesson.id === selectedLesson.id
    );

    if (currentIndex < lessons.length - 1) {
      setSelectedLesson(lessons[currentIndex + 1]);
    } else {
      setSelectedLesson(null);
    }
  }

  // TELA DE CONTEÚDO DA AULA
  if (selectedCourse && selectedLesson) {
    const detail = lessonDetails[selectedLesson.id];
    return (
      <div className="course-learning">
        <button
          className="course-back-button"
          onClick={() => setSelectedLesson(null)}
        >
          <ArrowLeft size={17} /> Voltar ao conteúdo
        </button>

        <div className="learning-header">
          <span className="eyebrow">{selectedCourse.category}</span>
          <h1>{selectedLesson.title}</h1>
          <p>{selectedCourse.title}</p>
          <span className="course-duration">
            <Clock3 size={15} /> {selectedLesson.duration}
          </span>
        </div>

        <section className="lesson-content card">
          <div className="lesson-icon">
            <BookOpen size={24} />
          </div>

          <h2>Vamos aprender?</h2>
          {detail?.objective && (
            <p className="lesson-objective">
              <Target size={16} /> <strong>Objetivo da aula:</strong> {detail.objective}
            </p>
          )}
          {(detail?.paragraphs || [selectedLesson.content]).map((paragraph) => (
            <p key={paragraph.slice(0, 40)}>{paragraph}</p>
          ))}

          {detail?.keyPoints && (
            <div className="lesson-points">
              <h3>Pontos-chave</h3>
              <ul>
                {detail.keyPoints.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          )}

          {detail?.example && (
            <div className="lesson-example">
              <h3>Na prática: fraco x forte</h3>
              <p className="example-weak"><span>Fraco</span>{detail.example.weak}</p>
              <p className="example-strong"><span>Forte</span>{detail.example.strong}</p>
            </div>
          )}

          {detail?.model && (
            <div className="lesson-model">
              <h3>Modelo para adaptar</h3>
              <p>{detail.model}</p>
            </div>
          )}

          {detail?.mistake && (
            <p className="lesson-mistake">
              <strong>Erro comum:</strong> {detail.mistake}
            </p>
          )}

          {detail?.quiz && <LessonQuiz key={selectedLesson.id} quiz={detail.quiz} />}

          <div className="lesson-exercise">
            <h3>Hora de praticar</h3>
            <p>{selectedLesson.exercise}</p>
          </div>

          <button
            className="button-secondary"
            onClick={() =>
              onPractice({
                title: selectedLesson.title,
                prompt: selectedLesson.exercise,
              })
            }
          >
            <Mic2 size={17} />
            Praticar este exercício gravando
          </button>

          {isLessonComplete(selectedCourse, selectedLesson) ? (
            <button className="button-primary" onClick={goToNextLesson}>
              <CheckCircle2 size={17} />
              Aula concluída — ir para a próxima
            </button>
          ) : (
            <button className="button-primary" onClick={markComplete}>
              <CheckCircle2 size={17} />
              Marcar como concluída
            </button>
          )}
        </section>
      </div>
    );
  }

  // TELA DE CONTEÚDO DO CURSO
  if (selectedCourse) {
    const progress = getProgress(selectedCourse);

    return (
      <div className="course-learning">
        <button
          className="course-back-button"
          onClick={() => setSelectedCourse(null)}
        >
          <ArrowLeft size={17} /> Voltar aos cursos
        </button>

        <div className="learning-header">
          <span className="eyebrow">{selectedCourse.category}</span>
          <h1>{selectedCourse.title}</h1>
          <p>{selectedCourse.description}</p>

          <div className="course-detail-meta">
            <span><Clock3 size={15} /> {selectedCourse.duration}</span>
            <span><BookOpen size={15} /> {selectedCourse.lessons} aulas</span>
          </div>
        </div>

        <section className="course-progress-card card">
          <div className="progress-meta">
            <span>Seu progresso</span>
            <strong>{progress}%</strong>
          </div>

          <div className="progress-track">
            <div
              className="progress-fill"
              style={{ width: `${progress}%` }}
            />
          </div>

          <p>
            {getCompletedCount(selectedCourse)} de {selectedCourse.lessons} aulas concluídas
          </p>
        </section>

        <div className="course-modules">
          {selectedCourse.modules.map((module, moduleIndex) => (
            <section className="module-card card" key={module.title}>
              <div className="module-heading">
                <span className="module-number">
                  Módulo {moduleIndex + 1}
                </span>
                <h2>{module.title}</h2>
              </div>

              {module.lessons.map((lesson, lessonIndex) => {
                const done = isLessonComplete(selectedCourse, lesson);

                return (
                  <button
                    className="lesson-row"
                    key={lesson.title}
                    onClick={() => setSelectedLesson(lesson)}
                  >
                    <span className={`lesson-status ${done ? "done" : ""}`}>
                      {done
                        ? <CheckCircle2 size={21} />
                        : <Circle size={21} />}
                    </span>

                    <span className="lesson-row-info">
                      <strong>
                        {lessonIndex + 1}. {lesson.title}
                      </strong>
                      <small>
                        <Clock3 size={13} /> {lesson.duration}
                      </small>
                    </span>

                    <ArrowRight size={17} />
                  </button>
                );
              })}
            </section>
          ))}
        </div>

        {progress === 100 && (
          <div className="course-completed-message">
            <Trophy size={23} />
            <div>
              <strong>Parabéns! Curso concluído!</strong>
              <p>Você completou todas as aulas deste curso.</p>
            </div>
          </div>
        )}
      </div>
    );
  }

  // LISTA DE CURSOS
  return (
    <>
      <div className="page-title-row">
        <div>
          <p className="eyebrow">APRENDA NO SEU RITMO</p>
          <h1>Meus cursos</h1>
          <p className="subheading">
            Conhecimento que ganha força quando vira prática.
          </p>
        </div>

        <span className="count-pill">{courses.length} cursos</span>
      </div>

      <div className="course-grid">
        {courses.map((course) => {
          const progress = getProgress(course);

          return (
            <article className="course-card" key={course.id}>
              <div className={`course-cover ${course.color}`}>
                <span>{course.category}</span>
                <PlayCircle size={34} />
              </div>

              <div className="course-card-body">
                <h2>{course.title}</h2>
                <p>{course.description}</p>

                <div className="course-meta">
                  <span><Clock3 size={14} /> {course.duration}</span>
                  <span>{course.lessons} aulas</span>
                </div>

                <div className="progress-meta">
                  <span>Progresso</span>
                  <strong>{progress}%</strong>
                </div>

                <div className="progress-track">
                  <div
                    className="progress-fill"
                    style={{ width: `${progress}%` }}
                  />
                </div>

                <button
                  className="button-secondary full-width"
                  onClick={() => openCourse(course)}
                >
                  {progress > 0 ? "Continuar curso" : "Começar curso"}
                  <ArrowRight size={16} />
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </>
  );
}

function LessonQuiz({ quiz }) {
  const [selected, setSelected] = useState(null);
  const answered = selected !== null;
  const correct = answered && selected === quiz.answer;

  return (
    <div className="lesson-quiz">
      <h3>Quiz rápido</h3>
      <p className="quiz-question">{quiz.question}</p>
      <div className="quiz-options">
        {quiz.options.map((option, index) => {
          const state = !answered
            ? ""
            : index === quiz.answer
              ? "is-correct"
              : index === selected
                ? "is-wrong"
                : "";
          return (
            <button
              key={option}
              type="button"
              className={`quiz-option ${state}`}
              onClick={() => setSelected(index)}
              aria-pressed={selected === index}
            >
              {option}
            </button>
          );
        })}
      </div>
      {answered && (
        <p className={`quiz-feedback ${correct ? "is-correct" : "is-wrong"}`} role="status">
          <strong>{correct ? "Isso aí! " : "Quase! "}</strong>
          {quiz.explanation}
        </p>
      )}
    </div>
  );
}
