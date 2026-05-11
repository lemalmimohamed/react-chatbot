import { createSlice } from "@reduxjs/toolkit";

export const initialSettingsState = {
  theme: "light",
};

const settingsSlice = createSlice({
  name: "settings",
  initialState: initialSettingsState,
  reducers: {
    setTheme: (state, action) => {
      state.theme = action.payload === "dark" ? "dark" : "light";
    },
  },
});

export const { setTheme } = settingsSlice.actions;
export const selectTheme = (state) => state.settings.theme;
export default settingsSlice.reducer;
