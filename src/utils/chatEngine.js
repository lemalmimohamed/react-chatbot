import responsesData from "../data/responses.json";

const stripAccents = (value = "") =>
  value.normalize("NFD").replace(/[\u0300-\u036f]/g, "");

export const botProfile = responsesData.bot;
export const outOfContextReply =
  "Je ne peux vous aider dans ce contexte-la.";

const randomFrom = (items) => items[Math.floor(Math.random() * items.length)];

const randomBetween = (min, max) =>
  Math.floor(Math.random() * (max - min + 1)) + min;

export const normalizeText = (value = "") =>
  stripAccents(value)
    .toLowerCase()
    .replace(/[^a-z0-9\s']/g, " ")
    .replace(/\s+/g, " ")
    .trim();

export const selectReplyForMessage = (messageText) => {
  const normalizedInput = normalizeText(messageText);
  const hasMeaningfulContent = normalizedInput.replace(/\s/g, "").length >= 2;

  if (!hasMeaningfulContent) {
    return {
      text: outOfContextReply,
      category: "general",
      delay: randomBetween(
        responsesData.typingDelay.min,
        responsesData.typingDelay.max,
      ),
    };
  }

  const matchingResponses = responsesData.responses.filter(({ triggers }) =>
    Array.isArray(triggers)
      ? triggers.some((trigger) =>
          normalizedInput.includes(normalizeText(trigger)),
        )
      : false,
  );

  if (matchingResponses.length > 0) {
    const pickedResponse = randomFrom(matchingResponses);
    return {
      text: pickedResponse.message,
      category: pickedResponse.category,
      delay: randomBetween(
        responsesData.typingDelay.min,
        responsesData.typingDelay.max,
      ),
    };
  }

  return {
    text: outOfContextReply,
    category: "general",
    delay: randomBetween(
      responsesData.typingDelay.min,
      responsesData.typingDelay.max,
    ),
  };
};

export const getWelcomeReply = () => {
  const greetingResponses = responsesData.responses.filter(
    (response) => response.category === "greeting",
  );

  const pickedResponse =
    greetingResponses.length > 0
      ? randomFrom(greetingResponses)
      : {
          message:
            "Bonjour ! Je suis ARIA, votre assistante NeoCare. Comment puis-je vous aider ?",
        };

  return {
    text: pickedResponse.message,
    category: "greeting",
  };
};

export const formatClock = (value) =>
  new Intl.DateTimeFormat("fr-FR", {
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(value));

export const formatDateTime = (value) =>
  new Intl.DateTimeFormat("fr-FR", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));
