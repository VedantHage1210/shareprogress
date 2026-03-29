const BASE_URL = process.env.REACT_APP_BASE_URL

// AUTH ENDPOINTS
export const authEndpoints = {
    SENDOTP_API: BASE_URL + "/auth/sendotp",
    SIGNUP_API: BASE_URL + "/auth/signup",
    LOGIN_API: BASE_URL + "/auth/login",
    RESETPASSTOKEN_API: BASE_URL + "/auth/reset-password-token",
    RESETPASSWORD_API: BASE_URL + "/auth/reset-password",
}

// TASKS ENDPONTS
export const taskEndpoints = {
    TASKS_BASE_URL: BASE_URL + "/tasks"
}
export const goalEndpoints = {
    GOALS_BASE_URL: BASE_URL + "/goals"
}

export const FOCUS_SESSION_ENDPOINTS = {
    CREATE_SESSION: BASE_URL + "/focus",
    GET_SESSIONS: BASE_URL + "/focus",
    DELETE_SESSION: BASE_URL + "/focus", // pass id dynamically
};

export const analyticsEndpoints = {
    ANALYTICS_BASE_URL: BASE_URL + "/analytics/weekly"
}