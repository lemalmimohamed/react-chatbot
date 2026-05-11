import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { AvatarBadge } from "../components/AvatarBadge";
import { PanelCard } from "../components/PanelCard";
import { StatCard } from "../components/StatCard";
import {
  selectConversation,
  selectSessionStartedAt,
  selectTotalMessages,
} from "../store/slices/messagesSlice";
import { selectTheme } from "../store/slices/settingsSlice";
import { selectUserProfile } from "../store/slices/userSlice";
import { formatClock, formatDateTime } from "../utils/chatEngine";

const capabilityTags = [
  "Rendez-vous",
  "Résultats",
  "Informations",
  "Urgences",
  "Bien-être",
];

export default function Dashboard() {
  const messages = useSelector(selectConversation);
  const totalMessages = useSelector(selectTotalMessages);
  const sessionStartedAt = useSelector(selectSessionStartedAt);
  const theme = useSelector(selectTheme);
  const { name, avatarId } = useSelector(selectUserProfile);

  const latestMessages = [...messages].slice(-4).reverse();
  const agentMessages = messages.filter((message) => message.sender === "user").length;
  const categoriesHandled = new Set(
    messages
      .map((message) => message.category)
      .filter((category) => category && category !== "agent"),
  ).size;

  return (
    <div className="dashboard-grid">
      <PanelCard className="hero-card">
        <div className="hero-copy">
          <p className="eyebrow">Poste de pilotage</p>
          <h2>Bienvenue, {name}</h2>
          <p>
            ARIA centralise les réponses simulées de NeoCare pour vos échanges
            patients. Depuis ce tableau, vous pouvez rejoindre le salon, suivre
            la session en cours et ajuster votre profil.
          </p>

          <div className="button-row">
            <Link to="/chat" className="button primary-btn">
              Ouvrir le chat
            </Link>
            <Link to="/settings" className="button ghost-btn">
              Personnaliser le profil
            </Link>
          </div>
        </div>

        <div className="hero-profile">
          <AvatarBadge avatarId={avatarId} size="lg" />
          <div>
            <strong>{name}</strong>
            <p>Début de session : {formatDateTime(sessionStartedAt)}</p>
            <p>Thème actif : {theme === "dark" ? "sombre" : "clair"}</p>
          </div>
        </div>
      </PanelCard>

      <div className="stat-grid">
        <StatCard
          eyebrow="Messages totaux"
          value={totalMessages}
          description="Toutes les bulles sont stockées dans Redux et persistent pendant la navigation."
        />
        <StatCard
          eyebrow="Messages agent"
          value={agentMessages}
          description="Échanges saisis depuis l'interface par l'agent connecté."
        />
        <StatCard
          eyebrow="Catégories couvertes"
          value={categoriesHandled}
          description="Types de réponses simulées déjà rencontrés pendant la session."
        />
      </div>

      <PanelCard className="activity-card">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Activité récente</p>
            <h3>Derniers échanges</h3>
          </div>
          <span className="pill">{formatClock(sessionStartedAt)} lancement</span>
        </div>

        <ul className="activity-list">
          {latestMessages.map((message) => (
            <li key={message.id}>
              <span className={`sender-tag ${message.sender}`}>{message.author}</span>
              <p>{message.text}</p>
            </li>
          ))}
        </ul>
      </PanelCard>

      <PanelCard className="capabilities-card">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Domaines simulés</p>
            <h3>Ce qu'ARIA sait traiter</h3>
          </div>
          <span className="pill pill-accent">Mock local</span>
        </div>

        <div className="capability-grid">
          {capabilityTags.map((tag) => (
            <span key={tag} className="capability-pill">
              {tag}
            </span>
          ))}
        </div>
      </PanelCard>
    </div>
  );
}
