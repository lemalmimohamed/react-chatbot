import { createSlice, nanoid } from "@reduxjs/toolkit";
import { botProfile, getWelcomeReply, selectReplyForMessage } from "../../utils/chatEngine";

const buildMessage = ({ sender, author, text, category }) => ({
  id: nanoid(),
  sender,
  author,
  text,
  category,
  timestamp: new Date().toISOString(),
});

export const createInitialMessagesState = () => {
  const welcomeReply = getWelcomeReply();

  return {
    messages: [
      buildMessage({
        sender: "bot",
        author: botProfile.name,
        text: welcomeReply.text,
        category: welcomeReply.category,
      }),
    ],
    sessionStartedAt: new Date().toISOString(),
    pendingReplies: 0,
    conversationVersion: 1,
  };
};

const initialState = createInitialMessagesState();

const messagesSlice = createSlice({
  name: "messages",
  initialState,
  reducers: {
    addUserMessage: (state, action) => {
      state.messages.push(
        buildMessage({
          sender: "user",
          author: action.payload.author,
          text: action.payload.text,
          category: "agent",
        }),
      );
    },
    addBotMessage: (state, action) => {
      state.messages.push(
        buildMessage({
          sender: "bot",
          author: botProfile.name,
          text: action.payload.text,
          category: action.payload.category,
        }),
      );
    },
    queueReply: (state) => {
      state.pendingReplies += 1;
    },
    resolveReply: (state) => {
      state.pendingReplies = Math.max(0, state.pendingReplies - 1);
    },
    resetConversation: (state) => {
      const nextState = createInitialMessagesState();
      nextState.conversationVersion = state.conversationVersion + 1;
      return nextState;
    },
  },
});

export const {
  addUserMessage,
  addBotMessage,
  queueReply,
  resolveReply,
  resetConversation,
} = messagesSlice.actions;

export const sendMessageAndSimulateReply = (rawText) => (dispatch, getState) => {
  const text = rawText.trim();

  if (!text) {
    return;
  }

  const { user, messages } = getState();
  const reply = selectReplyForMessage(text);
  const conversationVersion = messages.conversationVersion;

  dispatch(addUserMessage({ text, author: user.name }));
  dispatch(queueReply());

  globalThis.setTimeout(() => {
    if (getState().messages.conversationVersion !== conversationVersion) {
      return;
    }

    dispatch(addBotMessage({ text: reply.text, category: reply.category }));
    dispatch(resolveReply());
  }, reply.delay);
};

export const selectConversation = (state) => state.messages.messages;
export const selectSessionStartedAt = (state) => state.messages.sessionStartedAt;
export const selectTotalMessages = (state) => state.messages.messages.length;
export const selectIsTyping = (state) => state.messages.pendingReplies > 0;
export default messagesSlice.reducer;
