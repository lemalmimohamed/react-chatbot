import { AvatarBadge } from "./AvatarBadge";

export function TypingIndicator() {
  return (
    <div className="message-row bot typing-row" aria-live="polite">
      <AvatarBadge aria size="sm" />
      <div className="message-bubble typing-bubble">
        <div className="message-meta">
          <strong>ARIA</strong>
          <span>en direct</span>
        </div>
        <div className="typing-dots" aria-label="ARIA est en train d'écrire">
          <span />
          <span />
          <span />
        </div>
      </div>
    </div>
  );
}
