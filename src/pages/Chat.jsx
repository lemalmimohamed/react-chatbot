import { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { PanelCard } from "../components/PanelCard";
import { MessageBubble } from "../components/MessageBubble";
import { TypingIndicator } from "../components/TypingIndicator";
import {
  resetConversation,
  selectConversation,
  selectIsTyping,
  sendMessageAndSimulateReply,
} from "../store/slices/messagesSlice";
import { selectUserProfile } from "../store/slices/userSlice";

const quickPrompts = [
  "Bonjour",
  "Je voudrais prendre un rendez-vous en cardiologie",
  "Quels sont les horaires de la clinique ?",
  "J'ai de la fièvre depuis hier",
];

export default function Chat() {
  const dispatch = useDispatch();
  const messages = useSelector(selectConversation);
  const isTyping = useSelector(selectIsTyping);
  const { avatarId } = useSelector(selectUserProfile);
  const [draft, setDraft] = useState("");
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const sendMessage = (text) => {
    const trimmedText = text.trim();

    if (!trimmedText) {
      return;
    }

    dispatch(sendMessageAndSimulateReply(trimmedText));
    setDraft("");
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    sendMessage(draft);
  };

  const handleKeyDown = (event) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      sendMessage(draft);
    }
  };

  return (
    <div className="chat-grid">
      <PanelCard className="chat-card">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Conversation live</p>
            <h2>ARIA | salon sécurisé</h2>
          </div>
          <button
            type="button"
            className="button ghost-btn"
            onClick={() => dispatch(resetConversation())}
          >
            Réinitialiser
          </button>
        </div>

        <div className="message-stream" aria-live="polite">
          {messages.map((message) => (
            <MessageBubble
              key={message.id}
              message={message}
              userAvatarId={avatarId}
            />
          ))}
          {isTyping ? <TypingIndicator /> : null}
          <div ref={bottomRef} />
        </div>

        <form className="composer" onSubmit={handleSubmit}>
          <label className="sr-only" htmlFor="chat-message">
            Votre message
          </label>
          <textarea
            id="chat-message"
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Décrivez la demande du patient ou posez une question à ARIA..."
            rows={3}
          />
          <div className="composer-actions">
            <span className="hint">Entrée pour envoyer, Maj + Entrée pour un saut de ligne.</span>
            <button type="submit" className="button primary-btn" disabled={!draft.trim()}>
              Envoyer
            </button>
          </div>
        </form>
      </PanelCard>

      <PanelCard className="assistant-card">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Démarrage rapide</p>
            <h3>Prompts utiles</h3>
          </div>
          <span className="pill">4 raccourcis</span>
        </div>

        <div className="prompt-grid">
          {quickPrompts.map((prompt) => (
            <button
              key={prompt}
              type="button"
              className="prompt-card"
              onClick={() => sendMessage(prompt)}
            >
              {prompt}
            </button>
          ))}
        </div>

        <div className="assistant-note">
          <p className="eyebrow">Rappel projet</p>
          <p>
            Cette interface ne contacte aucun LLM externe. Toutes les réponses
            proviennent du fichier mock local et sont sélectionnées de manière
            pseudo-aléatoire selon les déclencheurs.
          </p>
        </div>
      </PanelCard>
    </div>
  );
}
