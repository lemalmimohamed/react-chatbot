import { Link } from "react-router-dom";
import { PanelCard } from "../components/PanelCard";

export default function NotFound() {
  return (
    <PanelCard className="not-found-card">
      <p className="eyebrow">Erreur de navigation</p>
      <h2>Cette vue n'existe pas.</h2>
      <p>
        La route demandée est introuvable. Revenez au tableau de bord pour
        reprendre la session NeoCare.
      </p>
      <Link to="/" className="button primary-btn">
        Retour à l'accueil
      </Link>
    </PanelCard>
  );
}
