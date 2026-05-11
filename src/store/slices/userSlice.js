import { createSlice } from "@reduxjs/toolkit";
import { avatarPresets } from "../../data/avatarPresets";

export const initialUserState = {
  name: "Agent Lina",
  avatarId: avatarPresets[0].id,
};

const userSlice = createSlice({
  name: "user",
  initialState: initialUserState,
  reducers: {
    updateProfile: (state, action) => {
      const { name, avatarId } = action.payload;
      state.name = name?.trim() || initialUserState.name;
      state.avatarId = avatarId || state.avatarId;
    },
  },
});

export const { updateProfile } = userSlice.actions;
export const selectUserProfile = (state) => state.user;
export default userSlice.reducer;
