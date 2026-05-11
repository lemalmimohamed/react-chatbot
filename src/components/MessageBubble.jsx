import { AvatarBadge } from "./AvatarBadge";
import { formatClock } from "../utils/chatEngine";

export function MessageBubble({ message, userAvatarId }) {
  const isUser = message.sender === "user";

  return (
    <article className={`message-row ${isUser ? "user" : "bot"}`}>
      <AvatarBadge avatarId={userAvatarId} aria={!isUser} size="sm" />
      <div className="message-bubble">
        <div className="message-meta">
          <strong>{message.author}</strong>
          <span>{formatClock(message.timestamp)}</span>
        </div>
        <p>{message.text}</p>
      </div>
    </article>
  );
}
