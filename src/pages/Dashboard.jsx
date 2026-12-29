import { ArrowRight, AudioLines, BookOpen, CheckCircle2, Clock3, Lock, Medal, Mic2, Play, Sparkles, Target } from "lucide-react";
import { activities, courses } from "../data/mockData.js";
import {
  courseProgressPercent,
  featuredCourse,
  loadCourseProgress,
  loadExams,
  loadPracticeHistory,
  loadPracticeStats,
  loadTrail,
  overallStats,
  trailStreak,
} from "../lib/storage.js";

export default function Dashboard({ onNavigate, onPractice }) {
  const progress = loadCourseProgress();
  const stats = overallStats(progress, courses);
  const practices = loadPracticeStats();
  const featured = featuredCourse(progress, courses);
  const featuredPercent = courseProgressPercent(progress, featured);
  const exams = loadExams();
  const trail = loadTrail();
  const trailDone = Object.keys(trail.done).length;
  const streak = trailStreak(trail);
  const passedExams = Object.values(exams).filter((exam) => exam.passed).length;
  const cleanPractice = loadPracticeHistory().some((entry) => entry.fillerTotal === 0 && entry.wordCount >= 20);
  const xp = stats.doneLessons * 20 + practices.count * 15 + trailDone * 10 + passedExams * 100;
  const medals = [
    { label: "Primeira aula", earned: stats.doneLessons >= 1 },
    { label: "Primeira gravação", earned: practices.count >= 1 },
    { label: "Fala limpa (sem vícios)", earned: cleanPractice },
    { label: "7 dias de trilha", earned: trailDone >= 7 },
    { label: "Sequência de 3 dias", earned: streak >= 3 },
    { label: "Curso aprovado", earned: passedExams >= 1 },
    { label: "Metade do caminho", earned: stats.percent >= 50 },
    { label: "Todos os cursos", earned: stats.percent === 100 },
  ];
  const weekday = new Intl.DateTimeFormat("pt-BR", { weekday: "long" })
    .format(new Date())
    .toUpperCase();

  return (
    <>
      <section className="welcome-row">
        <div>
          <p className="eyebrow">{weekday}, SEU MOMENTO DE EVOLUIR</p>
          <h1>Olá! Vamos desenvolver sua comunicação?</h1>
          <p className="subheading">Cada prática é uma oportunidade de encontrar a sua melhor voz.</p>
        </div>
        <div className="welcome-mark"><AudioLines size={36} /></div>
      </section>

      <section className="stats-grid">
        <Stat icon={Target} label="Progresso geral" value={`${stats.percent}%`} note="Nos cursos do Fala+" />
        <Stat icon={BookOpen} label="Cursos iniciados" value={String(stats.startedCourses)} note={`De ${courses.length} disponíveis`} />
        <Stat icon={CheckCircle2} label="Aulas concluídas" value={String(stats.doneLessons)} note={`De ${stats.totalLessons} aulas`} />
        <Stat icon={Mic2} label="Práticas realizadas" value={String(practices.count)} note="Neste dispositivo" />
      </section>

      <section className="section-block">
        <div className="section-heading">
          <div><p className="eyebrow">CONTINUE DE ONDE PAROU</p><h2>Seu aprendizado</h2></div>
          <button className="link-button" onClick={() => onNavigate("courses")}>Ver todos os cursos <ArrowRight size={16} /></button>
        </div>
        <article className="featured-course">
          <div className="featured-art"><AudioLines size={48} /><span>FALA+ ACADEMY</span></div>
          <div className="featured-info">
            <span className="tag">{featured.category.toUpperCase()}</span>
            <h3>{featured.title}</h3>
            <p>{featured.description}</p>
            <div className="progress-meta"><span>Seu progresso</span><strong>{featuredPercent}%</strong></div>
            <div className="progress-track"><div className="progress-fill" style={{ width: `${featuredPercent}%` }} /></div>
            <button className="button-primary compact" onClick={() => onNavigate("courses")}>
              <Play size={15} fill="currentColor" />
              {featuredPercent === 0 ? "Começar curso" : featuredPercent === 100 ? "Rever curso" : "Continuar curso"}
            </button>
          </div>
        </article>
      </section>

      <section className="section-block">
        <div className="quick-grid">
          <button type="button" className="quick-card card" onClick={() => onNavigate("simulator")}>
            <strong>Simulador</strong>
            <span>Entrevista, reunião e perguntas difíceis com feedback da fala.</span>
          </button>
          <button type="button" className="quick-card card" onClick={() => onNavigate("trail")}>
            <strong>Trilha de 21 dias</strong>
            <span>Um desafio curto por dia, com sequência para manter o ritmo.</span>
          </button>
          <button type="button" className="quick-card card" onClick={() => onNavigate("flashcards")}>
            <strong>Flashcards</strong>
            <span>Revise os pontos-chave das aulas em dois minutos.</span>
          </button>
          <button type="button" className="quick-card card" onClick={() => onNavigate("diagnostic")}>
            <strong>Diagnóstico inicial</strong>
            <span>Cinco perguntas para descobrir por qual curso começar.</span>
          </button>
        </div>
      </section>

      <section className="section-block">
        <div className="section-heading">
          <div><p className="eyebrow">TREINE UM POUCO HOJE</p><h2>Práticas recomendadas</h2></div>
          <button className="link-button" onClick={() => onPractice()}>Ir para prática <ArrowRight size={16} /></button>
        </div>
        <div className="activity-grid">
          {activities.slice(0, 2).map((activity, index) => (
            <article className="activity-card" key={activity.id}>
              <div className={`activity-icon activity-icon-${index}`}><Mic2 size={21} /></div>
              <div className="activity-copy"><h3>{activity.title}</h3><p>{activity.detail}</p><span><Clock3 size={13} /> {activity.time}</span></div>
              <button
                className="round-arrow"
                aria-label={`Abrir ${activity.title}`}
                onClick={() => onPractice({ title: activity.title, prompt: `${activity.title}. ${activity.detail}.` })}
              ><ArrowRight size={17} /></button>
            </article>
          ))}
        </div>
      </section>

      <section className="section-block">
        <div className="section-heading">
          <div><p className="eyebrow">CONQUISTAS</p><h2>Suas medalhas</h2></div>
        </div>
        <div className="xp-card card">
          <div className="xp-head">
            <span className="xp-level">Nível {Math.floor(xp / 200) + 1}</span>
            <strong>{xp} XP</strong>
          </div>
          <div className="progress-track">
            <div className="progress-fill" style={{ width: `${(xp % 200) / 2}%` }} />
          </div>
          <p>{200 - (xp % 200)} XP para o próximo nível · {medals.filter((medal) => medal.earned).length} de {medals.length} medalhas conquistadas</p>
        </div>
        <div className="medals-grid">
          {medals.map((medal) => (
            <div key={medal.label} className={`medal-card card ${medal.earned ? "is-earned" : ""}`}>
              <span className="medal-icon">{medal.earned ? <Medal size={22} /> : <Lock size={18} />}</span>
              <span>{medal.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="coach-banner">
        <div className="coach-icon"><Sparkles size={22} /></div>
        <div><strong>Feedback da sua fala, na hora.</strong><p>Grave um minuto e receba análise de ritmo, vícios de linguagem e pausas — direto no seu aparelho.</p></div>
        <button type="button" className="button-primary compact" onClick={() => onPractice()}>Gravar agora</button>
      </section>
    </>
  );
}

function Stat({ icon: Icon, label, value, note }) {
  return <article className="stat-card"><div className="stat-top"><span>{label}</span><Icon size={18} /></div><strong>{value}</strong><small>{note}</small></article>;
}
