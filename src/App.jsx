import { useState } from "react";
import AppShell from "./components/AppShell.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Courses from "./pages/Courses.jsx";
import Practice from "./pages/Practice.jsx";
import Profile from "./pages/Profile.jsx";
import Simulator from "./pages/Simulator.jsx";
import Trail from "./pages/Trail.jsx";
import Flashcards from "./pages/Flashcards.jsx";
import Diagnostic from "./pages/Diagnostic.jsx";

export default function App() {
  const [activePage, setActivePage] = useState("dashboard");
  // Exercício escolhido numa aula ou no painel, levado para a tela de prática.
  const [practiceContext, setPracticeContext] = useState(null);

  function openPractice(context = null) {
    setPracticeContext(context);
    setActivePage("practice");
  }

  // Mantém a navegação simples nesta versão de protótipo.
  function renderPage() {
    switch (activePage) {
      case "courses":
        return <Courses onPractice={openPractice} />;
      case "practice":
        return <Practice context={practiceContext} />;
      case "simulator":
        return <Simulator onPractice={openPractice} />;
      case "trail":
        return <Trail onPractice={openPractice} />;
      case "flashcards":
        return <Flashcards />;
      case "diagnostic":
        return <Diagnostic onNavigate={setActivePage} />;
      case "profile":
        return <Profile />;
      case "dashboard":
      default:
        return <Dashboard onNavigate={setActivePage} onPractice={openPractice} />;
    }
  }

  return (
    <AppShell activePage={activePage} onNavigate={setActivePage}>
      {renderPage()}
    </AppShell>
  );
}
