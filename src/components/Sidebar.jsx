import { AudioLines, BookOpen, CalendarCheck2, LayoutDashboard, MessagesSquare, UserRound, Mic2 } from "lucide-react";

const items = [
  { id: "dashboard", label: "Início", icon: LayoutDashboard },
  { id: "courses", label: "Cursos", icon: BookOpen },
  { id: "practice", label: "Praticar", icon: Mic2 },
  { id: "simulator", label: "Simulador", icon: MessagesSquare },
  { id: "trail", label: "Trilha", icon: CalendarCheck2 },
  { id: "profile", label: "Perfil", icon: UserRound }
];

export default function Sidebar({ activePage, onNavigate }) {
  return (
    <aside className="sidebar">
      <a className="brand-lockup" href="#" onClick={(event) => { event.preventDefault(); onNavigate("dashboard"); }}>
        <img src={`${import.meta.env.BASE_URL}brand/fala-plus.svg`} alt="Fala+ — Sua voz. Sua evolução." />
      </a>
      <div className="sidebar-label">MENU PRINCIPAL</div>
      <nav className="nav-list" aria-label="Menu principal">
        {items.map(({ id, label, icon: Icon }) => (
          <button key={id} className={`nav-item ${activePage === id ? "active" : ""}`} onClick={() => onNavigate(id)}>
            <Icon size={19} strokeWidth={1.9} />
            <span>{label}</span>
          </button>
        ))}
      </nav>
      <div className="sidebar-bottom">
        <div className="sidebar-tip-icon"><AudioLines size={20} /></div>
        <strong>Sua evolução começa com a prática.</strong>
        <p>Pequenos passos constroem uma comunicação mais segura.</p>
        <button className="text-button" onClick={() => onNavigate("practice")}>Fazer um exercício <span>→</span></button>
      </div>
      <div className="sidebar-version">VERSÃO DE PROTÓTIPO 0.6.1</div>
    </aside>
  );
}