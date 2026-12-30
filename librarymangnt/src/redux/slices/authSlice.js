import { createSlice } from "@reduxjs/toolkit";

const readStoredUser = () => {
  try {
    const storedUser = localStorage.getItem("user");
    return storedUser ? JSON.parse(storedUser) : null;
  } catch {
    localStorage.removeItem("user");
    return null;
  }
};

const initialState = {
  user: readStoredUser(),
};

const authSlice = createSlice({
  name: "auth",
  initialState,

  reducers: {
    setUser: (state, action) => {
      state.user = action.payload;
      try {
        localStorage.setItem("user", JSON.stringify(action.payload));
      } catch {
        // Ignore storage quota errors
      }
    },

    logoutUser: (state) => {
      state.user = null;
      try {
        localStorage.removeItem("user");
      } catch {
        // Ignore storage errors
      }
    },
  },
});

export const { setUser, logoutUser } = authSlice.actions;
export default authSlice.reducer;
