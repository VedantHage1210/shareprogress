import axios from 'axios';

const API_URL = 'http://localhost:4000/api/goals';

// Create Goal
export const createGoal = (goalData, token) => 
  axios.post(`${API_URL}/create`, goalData, { headers: { Authorization: `Bearer ${token}` } });

// Get Goals
export const getGoals = (token) => 
  axios.get(`${API_URL}`, { headers: { Authorization: `Bearer ${token}` } });

// Update Goal
export const updateGoal = (goalId, updatedData, token) => 
  axios.put(`${API_URL}/${goalId}`, updatedData, { headers: { Authorization: `Bearer ${token}` } });

// Delete Goal
export const deleteGoal = (goalId, token) => 
  axios.delete(`${API_URL}/${goalId}`, { headers: { Authorization: `Bearer ${token}` } });
