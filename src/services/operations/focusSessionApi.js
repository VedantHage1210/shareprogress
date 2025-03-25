import { apiConnector } from "../apiConnector";
import { FOCUS_SESSION_ENDPOINTS } from "../apis";
import { toast } from "react-toastify";

const { CREATE_SESSION, GET_SESSIONS, DELETE_SESSION } = FOCUS_SESSION_ENDPOINTS;

// Create a new focus session
export const createFocusSessionApi = async (sessionData, token) => {
  try {
    const response = await apiConnector("POST", CREATE_SESSION, sessionData, {
      Authorization: `Bearer ${token}`,
    });
    if(!response.data.success) {
        return null;
    }
    return response.data.session;
  } catch (error) {
    console.error("CREATE FOCUS SESSION ERROR:", error);
    toast.error("Failed to create focus session");
    throw error;
  }
};

// Get all focus sessions for user
export const getFocusSessionsApi = async (token) => {
  try {
    const response = await apiConnector("GET", GET_SESSIONS, null, {
      Authorization: `Bearer ${token}`,
    });
    if(!response.data.success) {
        return null;
    }
    return response.data.sessions;
  } catch (error) {
    console.error("GET FOCUS SESSIONS ERROR:", error);
    toast.error("Failed to fetch focus sessions");
  }
};

// Delete a focus session
export const deleteFocusSession = async (id, token) => {
  try {
    const response = await apiConnector("DELETE", `${DELETE_SESSION}/${id}`, null, {
      Authorization: `Bearer ${token}`,
    });
    return response?.data;
  } catch (error) {
    console.error("DELETE FOCUS SESSION ERROR:", error);
    toast.error("Failed to delete session");
    throw error;
  }
};
