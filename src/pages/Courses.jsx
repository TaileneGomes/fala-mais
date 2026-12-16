
import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Clock3,
  PlayCircle,
  BookOpen,
  CheckCircle2,
  Circle,
  Trophy
} from "lucide-react";

import { courses } from "../data/mockData.js";

const STORAGE_KEY = "fala-plus-course-progress";

function loadProgress() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : {};
  } catch (error) {
    console.error("Erro ao carregar progresso:", error);
    return {};
  }
}

export default function Courses() {
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [selectedLesson, setSelectedLesson] = useState(null);
  const [completed, setCompleted] = useState(loadProgress);

  function getAllLessons(course) {
    return course.modules.flatMap((module) => module.lessons);
  }

  function getCompletedCount(course) {
    return completed[course.id]?.length || 0;
  }

  function getProgress(course) {
    return Math.round(
      (getCompletedCount(course) / course.lessons) * 100
    );
  }

  function openCourse(course) {
    setSelectedCourse(course);
    setSelectedLesson(null);
  }

  function markComplete() {
    if (!selectedCourse || !selectedLesson) return;

    const lessonId = `${selectedCourse.id}-${selectedLesson.title}`;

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

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch (error) {
      console.error("Erro ao salvar progresso:", error);
    }

    goToNextLesson();
  }

  function isLessonComplete(course, lesson) {
    const lessonId = `${course.id}-${lesson.title}`;
    return (completed[course.id] || []).includes(lessonId);
  }

  function goToNextLesson() {
    const lessons = getAllLessons(selectedCourse);
    const currentIndex = lessons.findIndex(
      (lesson) => lesson.title === selectedLesson.title
    );

    if (currentIndex < lessons.length - 1) {
      setSelectedLesson(lessons[currentIndex + 1]);
    } else {
      setSelectedLesson(null);
    }
  }

  // TELA DE CONTEÚDO DA AULA
  if (selectedCourse && selectedLesson) {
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
          <p>{selectedLesson.content}</p>

          <div className="lesson-exercise">
            <h3>Hora de praticar</h3>
            <p>{selectedLesson.exercise}</p>
          </div>

          <button
            className="button-primary"
            onClick={markComplete}
            disabled={isLessonComplete(selectedCourse, selectedLesson)}
          >
            <CheckCircle2 size={17} />
            {isLessonComplete(selectedCourse, selectedLesson)
              ? "Aula concluída"
              : "Marcar como concluída"}
          </button>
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
