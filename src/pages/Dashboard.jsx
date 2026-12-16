import { ArrowRight, AudioLines, BookOpen, Clock3, Flame, Mic2, Play, Sparkles, Target } from "lucide-react";
import { activities, courses } from "../data/mockData.js";

export default function Dashboard({ onNavigate }) {
  const featured = courses[0];

  return (
    <>
      <section className="welcome-row">
        <div>
          <p className="eyebrow">QUARTA-FEIRA, SEU MOMENTO DE EVOLUIR</p>
          <h1>Olá! Vamos desenvolver sua comunicação?</h1>
          <p className="subheading">Cada prática é uma oportunidade de encontrar a sua melhor voz.</p>
        </div>
        <div className="welcome-mark"><AudioLines size={36} /></div>
      </section>

      <section className="stats-grid">
        <Stat icon={Target} label="Progresso geral" value="26%" note="Continue avançando" />
        <Stat icon={BookOpen} label="Cursos iniciados" value="2" note="De 3 disponíveis" />
        <Stat icon={Mic2} label="Práticas realizadas" value="4" note="Neste protótipo" />
        <Stat icon={Flame} label="Sequência atual" value="2 dias" note="Mantenha o ritmo" />
      </section>

      <section className="section-block">
        <div className="section-heading">
          <div><p className="eyebrow">CONTINUE DE ONDE PAROU</p><h2>Seu aprendizado</h2></div>
          <button className="link-button" onClick={() => onNavigate("courses")}>Ver todos os cursos <ArrowRight size={16} /></button>
        </div>
        <article className="featured-course">
          <div className="featured-art"><AudioLines size={48} /><span>FALA+ ACADEMY</span></div>
          <div className="featured-info">
            <span className="tag">FUNDAMENTOS DA COMUNICAÇÃO</span>
            <h3>{featured.title}</h3>
            <p>{featured.description}</p>
            <div className="progress-meta"><span>Seu progresso</span><strong>{featured.progress}%</strong></div>
            <div className="progress-track"><div className="progress-fill" style={{ width: `${featured.progress}%` }} /></div>
            <button className="button-primary compact" onClick={() => onNavigate("courses")}><Play size={15} fill="currentColor" /> Continuar curso</button>
          </div>
        </article>
      </section>

      <section className="section-block">
        <div className="section-heading">
          <div><p className="eyebrow">TREINE UM POUCO HOJE</p><h2>Práticas recomendadas</h2></div>
          <button className="link-button" onClick={() => onNavigate("practice")}>Ir para prática <ArrowRight size={16} /></button>
        </div>
        <div className="activity-grid">
          {activities.slice(0, 2).map((activity, index) => (
            <article className="activity-card" key={activity.id}>
              <div className={`activity-icon activity-icon-${index}`}><Mic2 size={21} /></div>
              <div className="activity-copy"><h3>{activity.title}</h3><p>{activity.detail}</p><span><Clock3 size={13} /> {activity.time}</span></div>
              <button className="round-arrow" aria-label={`Abrir ${activity.title}`} onClick={() => onNavigate("practice")}><ArrowRight size={17} /></button>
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