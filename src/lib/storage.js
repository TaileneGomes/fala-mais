// Armazenamento local do protótipo (sem backend ainda).
// Centraliza as chaves para painel, cursos, prática e perfil
// enxergarem os mesmos dados reais, em vez de números fixos.

export const COURSE_PROGRESS_KEY = "fala-plus-course-progress";
export const PROFILE_KEY = "fala-plus-profile";
export const PRACTICE_KEY = "fala-plus-practice-stats";

function loadJson(key, fallback) {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch (error) {
    console.error(`Erro ao carregar ${key}:`, error);
    return fallback;
  }
}

function saveJson(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (error) {
    console.error(`Erro ao salvar ${key}:`, error);
    return false;
  }
}

// ---------- Progresso dos cursos ----------

export function loadCourseProgress() {
  const saved = loadJson(COURSE_PROGRESS_KEY, {});
  return saved && typeof saved === "object" ? saved : {};
}

export function saveCourseProgress(progress) {
  return saveJson(COURSE_PROGRESS_KEY, progress);
}

export function allLessons(course) {
  return course.modules.flatMap((module) => module.lessons);
}

// Aceita o formato antigo (`<curso>-<título>`) e o novo (id da aula),
// para não apagar o progresso de quem já usou a primeira versão.
export function isLessonDone(progress, course, lesson) {
  const done = progress[course.id] || [];
  return done.includes(lesson.id) || done.includes(`${course.id}-${lesson.title}`);
}

export function completedCount(progress, course) {
  return allLessons(course).filter((lesson) => isLessonDone(progress, course, lesson)).length;
}

export function courseProgressPercent(progress, course) {
  if (!course.lessons) return 0;
  return Math.round((completedCount(progress, course) / course.lessons) * 100);
}

export function overallStats(progress, courses) {
  const totalLessons = courses.reduce((sum, course) => sum + course.lessons, 0);
  const doneLessons = courses.reduce((sum, course) => sum + completedCount(progress, course), 0);
  const startedCourses = courses.filter((course) => completedCount(progress, course) > 0).length;
  return {
    totalLessons,
    doneLessons,
    startedCourses,
    percent: totalLessons ? Math.round((doneLessons / totalLessons) * 100) : 0,
  };
}

// Curso em andamento primeiro; senão, o primeiro ainda não concluído.
export function featuredCourse(progress, courses) {
  return (
    courses.find((course) => {
      const percent = courseProgressPercent(progress, course);
      return percent > 0 && percent < 100;
    }) ||
    courses.find((course) => courseProgressPercent(progress, course) < 100) ||
    courses[0]
  );
}

// ---------- Perfil (nome/iniciais para a barra superior) ----------

export function loadProfileName() {
  const profile = loadJson(PROFILE_KEY, null);
  return profile?.name?.trim() || "Estudante";
}

export function initialsOf(name) {
  return (
    name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part[0])
      .join("")
      .toUpperCase() || "FA"
  );
}

// ---------- Práticas realizadas ----------

export function loadPracticeStats() {
  const stats = loadJson(PRACTICE_KEY, { count: 0, lastAt: null });
  return {
    count: Number.isFinite(stats?.count) ? stats.count : 0,
    lastAt: stats?.lastAt || null,
  };
}

export function recordPractice() {
  const stats = loadPracticeStats();
  const updated = { count: stats.count + 1, lastAt: new Date().toISOString() };
  saveJson(PRACTICE_KEY, updated);
  return updated;
}

// Histórico das análises de fala: só as métricas, nunca a transcrição.
export const PRACTICE_HISTORY_KEY = "fala-plus-practice-history";

export function loadPracticeHistory() {
  const history = loadJson(PRACTICE_HISTORY_KEY, []);
  return Array.isArray(history) ? history : [];
}

export function savePracticeAnalysis(analysis) {
  const entry = {
    at: new Date().toISOString(),
    wordsPerMinute: analysis.wordsPerMinute,
    fillerTotal: analysis.fillerTotal,
    wordCount: analysis.wordCount,
    durationSeconds: analysis.durationSeconds,
  };
  const updated = [entry, ...loadPracticeHistory()].slice(0, 10);
  saveJson(PRACTICE_HISTORY_KEY, updated);
  return updated;
}

// Trilha de 21 dias: guarda a data de conclusão de cada dia.
export const TRAIL_KEY = "fala-plus-trail";

export function loadTrail() {
  const trail = loadJson(TRAIL_KEY, null);
  return trail && typeof trail === "object" && trail.done ? trail : { done: {} };
}

export function completeTrailDay(day) {
  const trail = loadTrail();
  trail.done[day] = new Date().toISOString();
  saveJson(TRAIL_KEY, trail);
  return trail;
}

export function resetTrail() {
  const trail = { done: {} };
  saveJson(TRAIL_KEY, trail);
  return trail;
}

export function trailStreak(trail) {
  const days = new Set(
    Object.values(trail.done).map((iso) => new Date(iso).toDateString()),
  );
  let streak = 0;
  const cursor = new Date();
  if (!days.has(cursor.toDateString())) cursor.setDate(cursor.getDate() - 1);
  while (days.has(cursor.toDateString())) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}

// Avaliações finais, avaliação das aulas e diagnóstico inicial.
export const EXAMS_KEY = "fala-plus-exams";
export const RATINGS_KEY = "fala-plus-lesson-ratings";
export const DIAGNOSTIC_KEY = "fala-plus-diagnostic";

export function loadExams() {
  const exams = loadJson(EXAMS_KEY, {});
  return exams && typeof exams === "object" ? exams : {};
}

export function saveExamResult(courseId, result) {
  const exams = loadExams();
  const previous = exams[courseId];
  // Guarda a melhor nota; o certificado usa a melhor tentativa aprovada.
  if (!previous || result.score >= previous.score) {
    exams[courseId] = { ...result, at: new Date().toISOString() };
    saveJson(EXAMS_KEY, exams);
  }
  return exams;
}

export function loadLessonRatings() {
  const ratings = loadJson(RATINGS_KEY, {});
  return ratings && typeof ratings === "object" ? ratings : {};
}

export function saveLessonRating(lessonId, rating) {
  const ratings = loadLessonRatings();
  ratings[lessonId] = rating;
  saveJson(RATINGS_KEY, ratings);
  return ratings;
}

export function loadDiagnostic() {
  return loadJson(DIAGNOSTIC_KEY, null);
}

export function saveDiagnostic(diagnostic) {
  saveJson(DIAGNOSTIC_KEY, { ...diagnostic, at: new Date().toISOString() });
}
