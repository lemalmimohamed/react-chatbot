import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { AvatarBadge } from "../components/AvatarBadge";
import { PanelCard } from "../components/PanelCard";
import { avatarPresets } from "../data/avatarPresets";
import { setTheme, selectTheme } from "../store/slices/settingsSlice";
import { selectUserProfile, updateProfile } from "../store/slices/userSlice";

export default function Settings() {
  const dispatch = useDispatch();
  const { name, avatarId } = useSelector(selectUserProfile);
  const theme = useSelector(selectTheme);
  const [draftName, setDraftName] = useState(name);
  const [draftAvatarId, setDraftAvatarId] = useState(avatarId);
  const [draftTheme, setDraftTheme] = useState(theme);
  const [saveMessage, setSaveMessage] = useState("");

  useEffect(() => {
    setDraftName(name);
    setDraftAvatarId(avatarId);
    setDraftTheme(theme);
  }, [name, avatarId, theme]);

  const handleSubmit = (event) => {
    event.preventDefault();
    dispatch(
      updateProfile({
        name: draftName,
        avatarId: draftAvatarId,
      }),
    );
    dispatch(setTheme(draftTheme));
    setSaveMessage("Préférences enregistrées dans Redux et localStorage.");
  };

  return (
    <div className="settings-grid">
      <form className="settings-form" onSubmit={handleSubmit}>
        <PanelCard>
          <div className="section-heading">
            <div>
              <p className="eyebrow">Profil agent</p>
              <h2>Personnalisation</h2>
            </div>
            <span className="pill">{draftTheme === "dark" ? "Sombre" : "Clair"}</span>
          </div>

          <label className="field-label" htmlFor="display-name">
            Nom affiché
          </label>
          <input
            id="display-name"
            className="text-field"
            value={draftName}
            onChange={(event) => setDraftName(event.target.value)}
            placeholder="Nom de l'agent"
          />

          <div className="field-group">
            <span className="field-label">Avatar prédéfini</span>
            <div className="avatar-grid">
              {avatarPresets.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  className={`avatar-option ${
                    draftAvatarId === preset.id ? "selected" : ""
                  }`}
                  onClick={() => setDraftAvatarId(preset.id)}
                  aria-pressed={draftAvatarId === preset.id}
                >
                  <AvatarBadge avatarId={preset.id} />
                  <span>{preset.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="field-group">
            <span className="field-label">Thème d'interface</span>
            <div className="theme-switcher" role="group" aria-label="Choix du thème">
              <button
                type="button"
                className={`theme-option ${draftTheme === "light" ? "selected" : ""}`}
                onClick={() => setDraftTheme("light")}
              >
                Clair clinique
              </button>
              <button
                type="button"
                className={`theme-option ${draftTheme === "dark" ? "selected" : ""}`}
                onClick={() => setDraftTheme("dark")}
              >
                Nuit monitoring
              </button>
            </div>
          </div>

          <div className="button-row">
            <button type="submit" className="button primary-btn">
              Enregistrer
            </button>
            {saveMessage ? <span className="hint strong">{saveMessage}</span> : null}
          </div>
        </PanelCard>
      </form>

      <PanelCard className="preview-card">
        <p className="eyebrow">Aperçu</p>
        <div className="preview-header">
          <AvatarBadge avatarId={draftAvatarId} size="lg" />
          <div>
            <h3>{draftName.trim() || "Agent Lina"}</h3>
            <p>Poste NeoCare prêt pour le salon ARIA</p>
          </div>
        </div>

        <div className="preview-bubbles">
          <div className="preview-line bot">
            <span>ARIA</span>
            <p>Bonjour, comment puis-je vous aider aujourd'hui ?</p>
          </div>
          <div className="preview-line user">
            <span>{draftName.trim() || "Agent Lina"}</span>
            <p>Je souhaite consulter les horaires de la clinique.</p>
          </div>
        </div>
      </PanelCard>
    </div>
  );
}
