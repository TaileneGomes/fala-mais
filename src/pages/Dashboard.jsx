import { ArrowRight, AudioLines, BookOpen, CheckCircle2, Clock3, Mic2, Play, Sparkles, Target } from "lucide-react";
import { activities, courses } from "../data/mockData.js";
import {
  courseProgressPercent,
  featuredCourse,
  loadCourseProgress,
  loadPracticeStats,
  overallStats,
} from "../lib/storage.js";

export default function Dashboard({ onNavigate, onPractice }) {
  const progress = loadCourseProgress();
  const stats = overallStats(progress, courses);
  const practices = loadPracticeStats();
  const featured = featuredCourse(progress, courses);
  const featuredPercent = courseProgressPercent(progress, featured);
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

      <section className="coach-banner">
        <div className="coach-icon"><Sparkles size={22} /></div>
        <div><strong>Seu treinador de comunicação está sendo preparado.</strong><p>Em breve, você poderá receber análises personalizadas com inteligência artificial.</p></div>
        <span className="coming-soon">EM DESENVOLVIMENTO</span>
      </section>
    </>
  );
}

function Stat({ icon: Icon, label, value, note }) {
  return <article className="stat-card"><div className="stat-top"><span>{label}</span><Icon size={18} /></div><strong>{value}</strong><small>{note}</small></article>;
}
