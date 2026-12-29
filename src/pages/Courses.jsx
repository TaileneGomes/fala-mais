
import { useEffect, useRef, useState } from "react";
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
  Trophy,
  Volume2,
  Pause,
  Play,
  Download,
  Share2,
  Award,
  ThumbsUp,
  FileDown,
  GraduationCap
} from "lucide-react";

import { courses } from "../data/mockData.js";
import { lessonDetails } from "../data/lessonDetails.js";
import { extraExamQuestions } from "../data/finalExams.js";
import { openApostila } from "../lib/apostila.js";
import {
  allLessons,
  completedCount,
  courseProgressPercent,
  isLessonDone,
  loadCourseProgress,
  loadExams,
  loadLessonRatings,
  loadProfileName,
  saveCourseProgress,
  saveExamResult,
  saveLessonRating,
} from "../lib/storage.js";
import {
  downloadCertificate,
  drawCertificate,
  shareCertificate,
} from "../lib/certificate.js";

const courseMeta = {
  1: { level: "Iniciante", objective: "Base e clareza" },
  2: { level: "Intermediário", objective: "Apresentações" },
  3: { level: "Intermediário", objective: "Trabalho e entrevista" },
  4: { level: "Todos os níveis", objective: "Voz e presença" },
};

export default function Courses({ onPractice }) {
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [selectedLesson, setSelectedLesson] = useState(null);
  const [completed, setCompleted] = useState(loadCourseProgress);
  const [exams, setExams] = useState(loadExams);
  const [ratings, setRatings] = useState(loadLessonRatings);
  const [search, setSearch] = useState("");
  const [levelFilter, setLevelFilter] = useState("all");
  const [objectiveFilter, setObjectiveFilter] = useState("all");
  const [examOpen, setExamOpen] = useState(false);
  const [examAnswers, setExamAnswers] = useState([]);
  const [examResult, setExamResult] = useState(null);

  function getCompletedCount(course) {
    return completedCount(completed, course);
  }

  function getProgress(course) {
    return courseProgressPercent(completed, course);
  }

  function openCourse(course) {
    setSelectedCourse(course);
    setSelectedLesson(null);
    setExamOpen(false);
    setExamAnswers([]);
    setExamResult(null);
  }

  function buildExam(course) {
    const fromLessons = allLessons(course)
      .map((lesson) => lessonDetails[lesson.id]?.quiz)
      .filter(Boolean);
    return [...fromLessons, ...(extraExamQuestions[course.id] || [])].slice(0, 10);
  }

  function submitExam() {
    const questions = buildExam(selectedCourse);
    const score = questions.reduce(
      (total, question, index) => total + (examAnswers[index] === question.answer ? 1 : 0),
      0,
    );
    const passed = score >= Math.ceil(questions.length * 0.7);
    const code = `FALA-${selectedCourse.id}-${score}${questions.length}-${new Date().toISOString().slice(0, 10).replaceAll("-", "")}`;
    const result = { score, total: questions.length, passed, code };
    setExams({ ...saveExamResult(selectedCourse.id, result) });
    setExamResult(result);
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

  async function handleCertificate(share) {
    if (!selectedCourse) return;
    const exam = exams[selectedCourse.id];
    const canvas = drawCertificate({
      name: loadProfileName(),
      courseTitle: selectedCourse.title,
      lessons: selectedCourse.lessons,
      workload: selectedCourse.duration,
      scoreText: exam ? `avaliação final ${exam.score}/${exam.total}` : "",
      code: exam?.code || "",
      dateText: new Intl.DateTimeFormat("pt-BR", { dateStyle: "long" }).format(new Date()),
    });
    const fileName = `certificado-fala-mais-${selectedCourse.id}.png`;
    if (share && (await shareCertificate(canvas, fileName).catch(() => false))) return;
    downloadCertificate(canvas, fileName);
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
          <ListenLesson
            key={selectedLesson.id}
            title={selectedLesson.title}
            detail={detail}
            fallback={selectedLesson.content}
          />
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
              <button
                type="button"
                className="button-secondary compact"
                onClick={() => speakText(`${detail.example?.strong || ""}. ${detail.model}`)}
              >
                <Volume2 size={15} /> Ouvir o exemplo modelo
              </button>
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

          <div className="lesson-rating">
            {ratings[selectedLesson.id] ? (
              <span>Obrigado pelo retorno! Sua avaliação ajuda a melhorar as aulas.</span>
            ) : (
              <>
                <span>Esta aula foi útil?</span>
                <button
                  type="button"
                  className="button-secondary compact"
                  onClick={() => setRatings({ ...saveLessonRating(selectedLesson.id, "util") })}
                >
                  <ThumbsUp size={15} /> Útil
                </button>
                <button
                  type="button"
                  className="button-secondary compact"
                  onClick={() => setRatings({ ...saveLessonRating(selectedLesson.id, "mais-ou-menos") })}
                >
                  Mais ou menos
                </button>
              </>
            )}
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
            {" · "}{courseMeta[selectedCourse.id].level} · {courseMeta[selectedCourse.id].objective}
          </p>
          <button
            type="button"
            className="button-secondary compact"
            onClick={() => openApostila(selectedCourse, lessonDetails)}
          >
            <FileDown size={15} /> Apostila do curso (PDF)
          </button>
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

        <section className="card exam-card">
          <h2><GraduationCap size={20} /> Avaliação final</h2>
          {exams[selectedCourse.id]?.passed ? (
            <p>
              Aprovado(a) com <strong>{exams[selectedCourse.id].score}/{exams[selectedCourse.id].total}</strong>.
              Você já pode baixar seu certificado abaixo — ou refazer a prova para melhorar a nota.
            </p>
          ) : progress === 100 ? (
            <p>Você concluiu as aulas! Faça a avaliação final (10 questões, aprovação com 7 ou mais) para liberar o certificado.</p>
          ) : (
            <p>Conclua todas as aulas para liberar a avaliação final de 10 questões. Aprovação com 7 ou mais libera o certificado.</p>
          )}
          {!examOpen && (
            <button
              type="button"
              className="button-primary compact"
              disabled={progress !== 100}
              onClick={() => { setExamOpen(true); setExamAnswers([]); setExamResult(null); }}
            >
              {exams[selectedCourse.id] ? "Refazer avaliação" : "Fazer avaliação final"}
            </button>
          )}
          {examOpen && !examResult && (
            <div className="exam-questions">
              {buildExam(selectedCourse).map((question, qIndex) => (
                <fieldset key={question.question} className="exam-question">
                  <legend>{qIndex + 1}. {question.question}</legend>
                  {question.options.map((option, oIndex) => (
                    <label key={option}>
                      <input
                        type="radio"
                        name={`exam-${qIndex}`}
                        checked={examAnswers[qIndex] === oIndex}
                        onChange={() =>
                          setExamAnswers((current) => {
                            const next = [...current];
                            next[qIndex] = oIndex;
                            return next;
                          })
                        }
                      />{" "}
                      {option}
                    </label>
                  ))}
                </fieldset>
              ))}
              <button
                type="button"
                className="button-primary"
                disabled={examAnswers.filter((answer) => answer !== undefined).length < buildExam(selectedCourse).length}
                onClick={submitExam}
              >
                Enviar avaliação
              </button>
            </div>
          )}
          {examResult && (
            <div className="exam-result" role="status">
              <strong>
                {examResult.passed
                  ? `Aprovado(a)! Nota ${examResult.score}/${examResult.total}. Certificado liberado abaixo.`
                  : `Nota ${examResult.score}/${examResult.total}. Você precisa de 7 ou mais — revise as aulas e tente de novo.`}
              </strong>
              <ul>
                {buildExam(selectedCourse).map((question, qIndex) => (
                  <li key={question.question}>
                    {examAnswers[qIndex] === question.answer ? "✓" : "✗"} {question.question}
                    {examAnswers[qIndex] !== question.answer && (
                      <> — resposta certa: <strong>{question.options[question.answer]}</strong>. {question.explanation}</>
                    )}
                  </li>
                ))}
              </ul>
              <button type="button" className="button-secondary compact" onClick={() => { setExamOpen(false); setExamResult(null); }}>
                Fechar
              </button>
            </div>
          )}
        </section>

        {progress === 100 && exams[selectedCourse.id]?.passed && (
          <div className="course-completed-message">
            <Trophy size={23} />
            <div>
              <strong>Parabéns! Curso concluído!</strong>
              <p>Você completou todas as aulas deste curso. Baixe seu certificado com o nome do seu perfil.</p>
              <div className="certificate-actions">
                <button type="button" className="button-primary compact" onClick={() => handleCertificate(false)}>
                  <Download size={15} /> Baixar certificado
                </button>
                <button type="button" className="button-secondary compact" onClick={() => handleCertificate(true)}>
                  <Share2 size={15} /> Compartilhar
                </button>
              </div>
            </div>
            <Award size={23} />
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

      <div className="course-filters">
        <input
          type="search"
          placeholder="Buscar curso…"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          aria-label="Buscar curso"
        />
        <select value={levelFilter} onChange={(event) => setLevelFilter(event.target.value)} aria-label="Filtrar por nível">
          <option value="all">Todos os níveis</option>
          {[...new Set(Object.values(courseMeta).map((meta) => meta.level))].map((level) => (
            <option key={level} value={level}>{level}</option>
          ))}
        </select>
        <select value={objectiveFilter} onChange={(event) => setObjectiveFilter(event.target.value)} aria-label="Filtrar por objetivo">
          <option value="all">Todos os objetivos</option>
          {[...new Set(Object.values(courseMeta).map((meta) => meta.objective))].map((objective) => (
            <option key={objective} value={objective}>{objective}</option>
          ))}
        </select>
      </div>

      <div className="course-grid">
        {courses
          .filter((course) => {
            const meta = courseMeta[course.id];
            const matchesSearch = `${course.title} ${course.description} ${course.category}`
              .toLowerCase()
              .includes(search.trim().toLowerCase());
            return (
              matchesSearch &&
              (levelFilter === "all" || meta.level === levelFilter) &&
              (objectiveFilter === "all" || meta.objective === objectiveFilter)
            );
          })
          .map((course) => {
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
                  <span>{courseMeta[course.id].level}</span>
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

// Ouvir a aula com a voz do próprio aparelho (síntese de voz do navegador).
function ListenLesson({ title, detail, fallback }) {
  const [state, setState] = useState("idle"); // idle | speaking | paused
  const supported = typeof window !== "undefined" && "speechSynthesis" in window;
  const utteranceRef = useRef(null);

  useEffect(
    () => () => {
      if (supported) window.speechSynthesis.cancel();
    },
    [supported],
  );

  if (!supported) return null;

  function speak() {
    if (state === "paused") {
      window.speechSynthesis.resume();
      setState("speaking");
      return;
    }
    window.speechSynthesis.cancel();
    const parts = [
      title,
      detail?.objective ? `Objetivo da aula: ${detail.objective}` : "",
      ...(detail?.paragraphs || [fallback]),
      detail?.keyPoints ? `Pontos-chave: ${detail.keyPoints.join(". ")}` : "",
      detail?.model ? `Modelo para adaptar: ${detail.model}` : "",
    ].filter(Boolean);
    const utterance = new SpeechSynthesisUtterance(parts.join(". "));
    utterance.lang = "pt-BR";
    utterance.rate = 1;
    const voice = window.speechSynthesis
      .getVoices()
      .find((item) => item.lang?.toLowerCase().startsWith("pt"));
    if (voice) utterance.voice = voice;
    utterance.onend = () => setState("idle");
    utterance.onerror = () => setState("idle");
    utteranceRef.current = utterance;
    window.speechSynthesis.speak(utterance);
    setState("speaking");
  }

  function pause() {
    window.speechSynthesis.pause();
    setState("paused");
  }

  function stop() {
    window.speechSynthesis.cancel();
    setState("idle");
  }

  return (
    <div className="listen-lesson">
      {state === "speaking" ? (
        <button type="button" className="button-secondary compact" onClick={pause}>
          <Pause size={15} /> Pausar áudio
        </button>
      ) : (
        <button type="button" className="button-secondary compact" onClick={speak}>
          {state === "paused" ? <Play size={15} /> : <Volume2 size={15} />}
          {state === "paused" ? "Continuar ouvindo" : "Ouvir esta aula"}
        </button>
      )}
      {state !== "idle" && (
        <button type="button" className="button-secondary compact" onClick={stop}>
          Parar
        </button>
      )}
    </div>
  );
}

function speakText(text) {
  if (!("speechSynthesis" in window) || !text.trim()) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "pt-BR";
  const voice = window.speechSynthesis
    .getVoices()
    .find((item) => item.lang?.toLowerCase().startsWith("pt"));
  if (voice) utterance.voice = voice;
  window.speechSynthesis.speak(utterance);
}
