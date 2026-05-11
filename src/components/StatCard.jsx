import { PanelCard } from "./PanelCard";

export function StatCard({ eyebrow, value, description }) {
  return (
    <PanelCard className="stat-card" as="article">
      <p className="eyebrow">{eyebrow}</p>
      <p className="stat-value">{value}</p>
      <p className="stat-description">{description}</p>
    </PanelCard>
  );
}
