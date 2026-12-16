import { useState } from "react";
import AppShell from "./components/AppShell.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Courses from "./pages/Courses.jsx";
import Practice from "./pages/Practice.jsx";
import Profile from "./pages/Profile.jsx";

export default function App() {
  const [activePage, setActivePage] = useState("dashboard");

  // Mantém a navegação simples nesta primeira versão de protótipo.
  function renderPage() {
    switch (activePage) {
      case "courses":
        return <Courses />;
      case "practice":
        return <Practice />;
      case "profile":
        return <Profile />;
      case "dashboard":
      default:
        return <Dashboard onNavigate={setActivePage} />;
    }
  }

  return (
    <AppShell activePage={activePage} onNavigate={setActivePage}>
      {renderPage()}
    </AppShell>
  );
}