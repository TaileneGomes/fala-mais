
import "../styles/profile.css";
import { useEffect, useState } from "react";
import {
  Bell,
  LockKeyhole,
  Mail,
  UserRound,
  Save,
  Pencil,
  ShieldCheck,
  CheckCircle2,
  Info,
  X,
} from "lucide-react";

const STORAGE_KEY = "fala-plus-profile";

const defaultProfile = {
  name: "Estudante",
  email: "",
  notifications: {
    practice: true,
    progress: true,
    news: false,
  },
};

function loadProfile() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (!saved) return defaultProfile;

    const parsed = JSON.parse(saved);

    return {
      ...defaultProfile,
      ...parsed,
      notifications: {
        ...defaultProfile.notifications,
        ...(parsed.notifications || {}),
      },
    };
  } catch (error) {
    console.error("Erro ao carregar perfil:", error);
    return defaultProfile;
  }
}

export default function Profile() {
  const [profile, setProfile] = useState(loadProfile);
  const [editing, setEditing] = useState(false);
  const [showPrivacy, setShowPrivacy] = useState(false);
  const [message, setMessage] = useState("");

  const [form, setForm] = useState({
    name: profile.name,
    email: profile.email,
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
    } catch (error) {
      console.error("Erro ao salvar perfil:", error);
      setMessage("Não foi possível salvar as alterações.");
    }
  }, [profile]);

  function getInitials(name) {
    return name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part[0])
      .join("")
      .toUpperCase() || "FA";
  }

  function saveProfile(event) {
    event.preventDefault();

    if (!form.name.trim()) {
      setMessage("Informe seu nome.");
      return;
    }

    if (
      form.email.trim() &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())
    ) {
      setMessage("Informe um e-mail válido.");
      return;
    }

    setProfile((current) => ({
      ...current,
      name: form.name.trim(),
      email: form.email.trim(),
    }));

    setEditing(false);
    setMessage("Informações salvas com sucesso!");
  }

  function toggleNotification(key) {
    setProfile((current) => ({
      ...current,
      notifications: {
        ...current.notifications,
        [key]: !current.notifications[key],
      },
    }));

    setMessage("Preferência atualizada!");
  }

  function cancelEditing() {
    setForm({
      name: profile.name,
      email: profile.email,
    });
    setEditing(false);
  }

  return (
    <>
      <div className="page-title-row">
        <div>
          <p className="eyebrow">SUA CONTA</p>
          <h1>Meu perfil</h1>
          <p className="subheading">
            Gerencie suas informações e preferências.
          </p>
        </div>
      </div>

      {message && (
        <div className="profile-message" role="status">
          <CheckCircle2 size={18} />
          <span>{message}</span>
          <button
            type="button"
            onClick={() => setMessage("")}
            aria-label="Fechar mensagem"
          >
            <X size={16} />
          </button>
        </div>
      )}

      {/* CARTÃO PRINCIPAL */}
      <section className="profile-card card">
        <div className="profile-avatar">
          {getInitials(profile.name)}
        </div>

        <div className="profile-main-info">
          <h2>Olá, {profile.name}!</h2>
          <p>Seu espaço de evolução no Fala+.</p>

          <span className="plan-pill">
            <span className="plan-dot" />
            Plano gratuito
          </span>
        </div>

        <button
          className="profile-edit-button"
          onClick={() => {
            setForm({
              name: profile.name,
              email: profile.email,
            });
            setEditing(true);
          }}
        >
          <Pencil size={16} />
          Editar perfil
        </button>
      </section>

      {/* EDIÇÃO DOS DADOS */}
      {editing && (
        <section className="card profile-form-card">
          <div className="profile-section-heading">
            <h2>Editar informações</h2>
            <p>Atualize seus dados pessoais.</p>
          </div>

          <form onSubmit={saveProfile}>
            <label htmlFor="profile-name">Nome</label>
            <input
              id="profile-name"
              type="text"
              value={form.name}
              onChange={(event) =>
                setForm({ ...form, name: event.target.value })
              }
              placeholder="Seu nome"
              maxLength={80}
              required
            />

            <label htmlFor="profile-email">E-mail</label>
            <input
              id="profile-email"
              type="email"
              value={form.email}
              onChange={(event) =>
                setForm({ ...form, email: event.target.value })
              }
              placeholder="seuemail@exemplo.com"
              maxLength={120}
            />

            <div className="profile-form-actions">
              <button type="button" onClick={cancelEditing}>
                Cancelar
              </button>

              <button type="submit" className="profile-save-button">
                <Save size={16} />
                Salvar alterações
              </button>
            </div>
          </form>
        </section>
      )}

      {/* INFORMAÇÕES PESSOAIS */}
      <section className="settings-list card">
        <div className="profile-section-heading">
          <h2>Informações da conta</h2>
          <p>Seus dados neste dispositivo.</p>
        </div>

        <Setting
          icon={UserRound}
          title="Nome"
          description={profile.name}
        />

        <Setting
          icon={Mail}
          title="E-mail"
          description={profile.email || "E-mail ainda não informado"}
        />

        <Setting
          icon={ShieldCheck}
          title="Assinatura"
          description="Plano gratuito — demonstração"
        />
      </section>

      {/* NOTIFICAÇÕES */}
      <section className="settings-list card">
        <div className="profile-section-heading">
          <h2>Notificações</h2>
          <p>Escolha quais avisos deseja receber.</p>
        </div>

        <NotificationOption
          title="Lembretes de prática"
          description="Lembretes para manter sua rotina de exercícios."
          checked={profile.notifications.practice}
          onChange={() => toggleNotification("practice")}
        />

        <NotificationOption
          title="Progresso e conquistas"
          description="Avisos sobre sua evolução no aplicativo."
          checked={profile.notifications.progress}
          onChange={() => toggleNotification("progress")}
        />

        <NotificationOption
          title="Novidades do Fala+"
          description="Informações sobre novos cursos e recursos."
          checked={profile.notifications.news}
          onChange={() => toggleNotification("news")}
        />

        <p className="profile-info-note">
          <Info size={15} />
          Nesta versão, as preferências ficam salvas no navegador.
          Ainda não são enviados avisos reais.
        </p>
      </section>

      {/* PRIVACIDADE */}
      <section className="settings-list card">
        <div className="profile-section-heading">
          <h2>Privacidade e segurança</h2>
          <p>Informações sobre seus dados.</p>
        </div>

        <button
          className="privacy-action"
          onClick={() => setShowPrivacy(!showPrivacy)}
        >
          <span className="setting-icon">
            <LockKeyhole size={19} />
          </span>

          <span className="privacy-action-text">
            <strong>Privacidade e dados</strong>
            <small>Entenda como seus dados são tratados nesta versão.</small>
          </span>

          <span className="privacy-arrow">
            {showPrivacy ? "Fechar" : "Ver detalhes"}
          </span>
        </button>

        {showPrivacy && (
          <div className="privacy-details">
            <h3>Sobre esta versão demonstrativa</h3>
            <ul>
              <li>Seu perfil é armazenado localmente no navegador.</li>
              <li>Não existe cadastro ou autenticação real nesta etapa.</li>
              <li>Os dados não estão sincronizados entre dispositivos.</li>
              <li>A integração com banco de dados será implementada futuramente.</li>
            </ul>
          </div>
        )}
      </section>

      <p className="privacy-note">
        Fala+ · Protótipo demonstrativo 0.6.1
      </p>
    </>
  );
}

function Setting({ icon: Icon, title, description }) {
  return (
    <div className="setting-row">
      <span className="setting-icon">
        <Icon size={19} />
      </span>

      <div>
        <strong>{title}</strong>
        <p>{description}</p>
      </div>
    </div>
  );
}

function NotificationOption({ title, description, checked, onChange }) {
  return (
    <div className="setting-row notification-row">
      <span className="setting-icon">
        <Bell size={19} />
      </span>

      <div className="notification-description">
        <strong>{title}</strong>
        <p>{description}</p>
      </div>

      <label className="profile-switch">
        <input
          type="checkbox"
          checked={checked}
          onChange={onChange}
        />
        <span className="profile-switch-slider" />
      </label>
    </div>
  );
}
