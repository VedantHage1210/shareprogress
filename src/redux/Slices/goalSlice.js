import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  goals: [],
  loading: false,
};

const goalSlice = createSlice({
  name: 'goals',
  initialState,
  reducers: {
    setGoals: (state, action) => {
      state.goals = action.payload;
    },
    addGoal: (state, action) => {
      state.goals.push(action.payload);
    },
    updateGoal: (state, action) => {
      state.goals = state.goals.map(goal =>
        goal._id === action.payload._id ? action.payload : goal
      );
    },
    deleteGoal: (state, action) => {
      state.goals = state.goals.filter(goal => goal._id !== action.payload);
    },
  },
});

export const { setGoals, addGoal, updateGoal, deleteGoal } = goalSlice.actions;
export default goalSlice.reducer;
