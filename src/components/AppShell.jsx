import { useEffect } from "react";
import { NavLink, Outlet, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
import { AvatarBadge } from "./AvatarBadge";
import { PanelCard } from "./PanelCard";
import { selectTheme } from "../store/slices/settingsSlice";
import { selectTotalMessages } from "../store/slices/messagesSlice";
import { selectUserProfile } from "../store/slices/userSlice";

const navItems = [
  { to: "/", label: "Dashboard", end: true },
  { to: "/chat", label: "Salon ARIA" },
  { to: "/settings", label: "Paramètres" },
];

const pageTitles = {
  "/": "Tableau de bord",
  "/chat": "Salon conversationnel",
  "/settings": "Paramètres agent",
};

export function AppShell() {
  const location = useLocation();
  const theme = useSelector(selectTheme);
  const totalMessages = useSelector(selectTotalMessages);
  const { name, avatarId } = useSelector(selectUserProfile);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const currentTitle = pageTitles[location.pathname] ?? "Page introuvable";
  const themeLabel = theme === "dark" ? "Mode sombre" : "Mode clair";

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand-block">
          <div className="brand-mark">NC</div>
          <div>
            <p className="eyebrow">NeoCare Medical Hub</p>
            <h2>ARIA Console</h2>
            <p className="brand-copy">
              Interface de gestion conversationnelle locale, pensée pour les
              équipes médicales.
            </p>
          </div>
        </div>

        <nav className="side-nav" aria-label="Navigation principale">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `nav-link ${isActive ? "active" : ""}`.trim()
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <PanelCard className="sidebar-card">
          <div className="sidebar-card-header">
            <AvatarBadge avatarId={avatarId} />
            <div>
              <strong>{name}</strong>
              <p>Session locale sécurisée</p>
            </div>
          </div>
          <div className="sidebar-metrics">
            <span className="pill pill-accent">{themeLabel}</span>
            <span className="pill">{totalMessages} messages</span>
          </div>
        </PanelCard>
      </aside>

      <div className="content-column">
        <header className="topbar">
          <div>
            <p className="eyebrow">ChatUI-Pro | simulation médicale</p>
            <h1>{currentTitle}</h1>
          </div>
          <div className="topbar-actions">
            <span className="pill pill-accent">Réponses 100% locales</span>
            <span className="pill">React + Redux Toolkit</span>
          </div>
        </header>

        <main className="page-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
