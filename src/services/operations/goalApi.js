import { toast } from "react-toastify";
import { apiConnector } from "../apiConnector";
import { goalEndpoints } from "../apis";

const { GOALS_BASE_URL } = goalEndpoints;

// Fetch all goals for the logged-in user
export const fetchAllGoals = async (token) => {
    try {
        const response = await apiConnector("GET", GOALS_BASE_URL, null, {
            Authorization: `Bearer ${token}`,
        });
        if (!response.data.success) {
            return null;
        }
        return response.data.data;
    } catch (error) {
        console.log("Error Fetching Goals:", error);
        toast.error("Could Not Fetch Goals");
    }
};

// Create a new goal
export const createGoalApi = async (token, data) => {
    const toastId = toast.loading("Loading...");
    try {
        const response = await apiConnector("POST", GOALS_BASE_URL, data, {
            Authorization: `Bearer ${token}`,
        });
        console.log("CREATED GOAL API RESPONSE:", response.data);
        return response.data.data;
    } catch (error) {
        console.log("ERROR WHILE CREATING GOAL:", error);
        toast.error("Error In Creating Goal");
    } finally {
        toast.dismiss(toastId);
    }
};

// Update a goal
export const updateGoalApi = async (token, goalId, data) => {
    const toastId = toast.loading("Loading...");
    try {
        const response = await apiConnector(
            "PUT",
            `${GOALS_BASE_URL}/${goalId}`,
            data,
            {
                Authorization: `Bearer ${token}`,
            }
        );
        if (!response.data.success) {
            toast.error("Can't Update Goal!");
            return null;
        }
        toast.success('Goal Updated Successfully!');
        return response.data.data;
    } catch (error) {
        console.log("ERROR WHILE UPDATING GOAL:", error);
        toast.error("Error In Updating Goal");
    } finally {
        toast.dismiss(toastId);
    }
};

// Delete a goal
export const deleteGoalApi = async (token, goalId) => {
    const toastId = toast.loading("Loading...");
    try {
        const response = await apiConnector(
            "DELETE",
            `${GOALS_BASE_URL}/${goalId}`,
            null,
            {
                Authorization: `Bearer ${token}`,
            }
        );
        if (!response.data.success) {
            console.log("DELETE GOAL API ERROR:", response.data);
            toast.error("Can't Delete Goal!");
        } else {
            toast.success('Task Deleted!');
        }
        return response.data.success;
    } catch (error) {
        console.error("Error deleting goal:", error);
        toast.error("Error In Deleting Goal");
    } finally {
        toast.dismiss(toastId);
    }
};

// Update a goal progress
export const updateGoalProgressApi = async (token, goalId, data) => {
    try {
        const response = await apiConnector(
            "PUT",
            `${GOALS_BASE_URL}/${goalId}`,
            data,
            {
                Authorization: `Bearer ${token}`,
            }
        );
        if (!response.data.success) {
            toast.error("Can't Update Goal!");
            return null;
        }
        return response.data.data;
    } catch (error) {
        console.log("ERROR WHILE UPDATING GOAL:", error);
        toast.error("Error In Updating Goal");
    }
};