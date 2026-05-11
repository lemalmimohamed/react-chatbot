export function PanelCard({ as: Tag = "section", className = "", children }) {
  const classNames = ["panel-card", className].filter(Boolean).join(" ");

  return <Tag className={classNames}>{children}</Tag>;
}
