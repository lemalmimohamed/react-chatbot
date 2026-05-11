import { configureStore } from "@reduxjs/toolkit";
import messagesReducer, {
  createInitialMessagesState,
} from "./slices/messagesSlice";
import settingsReducer, {
  initialSettingsState,
} from "./slices/settingsSlice";
import userReducer, { initialUserState } from "./slices/userSlice";

const STORAGE_KEY = "neocare-chatui-state";

const loadState = () => {
  if (typeof window === "undefined") {
    return undefined;
  }

  try {
    const serializedState = window.localStorage.getItem(STORAGE_KEY);

    if (!serializedState) {
      return undefined;
    }

    const parsedState = JSON.parse(serializedState);
    const baseMessagesState = createInitialMessagesState();

    return {
      user: {
        ...initialUserState,
        ...parsedState.user,
      },
      settings: {
        ...initialSettingsState,
        ...parsedState.settings,
      },
      messages: {
        ...baseMessagesState,
        ...parsedState.messages,
        pendingReplies: 0,
        messages:
          parsedState.messages?.messages?.length > 0
            ? parsedState.messages.messages
            : baseMessagesState.messages,
      },
    };
  } catch {
    return undefined;
  }
};

const saveState = (state) => {
  if (typeof window === "undefined") {
    return;
  }

  try {
    const stateToPersist = {
      user: state.user,
      settings: state.settings,
      messages: {
        ...state.messages,
        pendingReplies: 0,
      },
    };

    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(stateToPersist));
  } catch {
    return;
  }
};

export const store = configureStore({
  reducer: {
    messages: messagesReducer,
    user: userReducer,
    settings: settingsReducer,
  },
  preloadedState: loadState(),
});

store.subscribe(() => {
  saveState(store.getState());
});
