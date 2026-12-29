import Sidebar from "./Sidebar.jsx";
import { initialsOf, loadProfileName } from "../lib/storage.js";

export default function AppShell({ activePage, onNavigate, children }) {
  return (
    <div className="app-layout">
      <Sidebar activePage={activePage} onNavigate={onNavigate} />
      <main className="main-area">
        <header className="topbar">
          <div className="mobile-brand">
            <img src={`${import.meta.env.BASE_URL}brand/fala-plus.svg`} alt="Fala+" />
          </div>
          <div className="topbar-spacer" />
          <span className="plan-pill"><span className="plan-dot" /> Plano gratuito</span>
          <button className="avatar" aria-label="Abrir perfil" onClick={() => onNavigate("profile")}>{initialsOf(loadProfileName())}</button>
        </header>
        <div className="page-content">{children}</div>
        <footer className="footer-note">Fala+ <span>·</span> Sua voz. Sua evolução.</footer>
      </main>
    </div>
  );
}