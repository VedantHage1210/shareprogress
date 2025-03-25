import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  sessions: [],
  loading: false,
  error: null,
};

const focusSessionSlice = createSlice({
  name: "focusSession",
  initialState,
  reducers: {
    setLoading(state, action) {
      state.loading = action.payload;
    },
    setSessions(state, action) {
      state.sessions = action.payload;
    },
    setError(state, action) {
      state.error = action.payload;
    },
    addSession(state, action) {
      state.sessions.unshift(action.payload); // Add newly created session to top
    },
    removeSession(state, action) {
      state.sessions = state.sessions.filter(session => session._id !== action.payload);
    },
  },
});

export const { setLoading, setSessions, setError, addSession, removeSession } = focusSessionSlice.actions;
export default focusSessionSlice.reducer;
