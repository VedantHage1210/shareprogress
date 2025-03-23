import { toast } from "react-toastify";
import { apiConnector } from "../apiConnector";
import { taskEndpoints } from "../apis";

const { TASKS_BASE_URL } = taskEndpoints;

// fetch all the tasks for logged in user
export const fetchAllTasks = async (token) => {
    try {
        const response = await apiConnector("GET", TASKS_BASE_URL, null, {
            Authorization: `Bearer ${token}`,
        });
        if(!response.data.success){
            return null;
        }
        return response.data.tasks;
    } catch (error) {
        console.log('Error Fetching Tasks: ', error);
        toast.error("Could Not Fetch Tasks");
    }
};

// create a task 
export const createTaskApi = async (token, data) => {
    const toastId = toast.loading("Loading...");
    try {
        const response = await apiConnector('POST', TASKS_BASE_URL, data, {
            Authorization: `Bearer ${token}`,
        });
        console.log('CREATED TASK API REPSONSE: ', response.data);
        return response.data.task;
    } catch (error) {
        console.log('ERROR WHILE CREATING TASK: ', error);
        toast.error('Error In Creating Tasks');
    } finally {
        toast.dismiss(toastId);
    }
}

// update task
export const updateTaskApi = async (token, taskId, data) => {
    const toastId = toast.loading("Loading...");
    try {
        const response = await apiConnector('PUT', `${TASKS_BASE_URL}/${taskId}`, data, {
            Authorization: `Bearer ${token}`,
        });
        if(!response.data.success) {
            return null;
        } 
        return response.data.task;
    } catch (error) {
        console.log('ERROR WHILE UPDATING TASK: ', error);
        toast.error('Error In Updating Tasks');
    } finally {
        toast.dismiss(toastId);
    }
}

// Delete a task
export const deleteTaskApi = async (token, taskId) => {
    const toastId = toast.loading("Loading...");
    try {
        const response = await apiConnector("DELETE", `${TASKS_BASE_URL}/${taskId}`, null, {
            Authorization: `Bearer ${token}`,
        });
        if(!response.data.success) {
            console.log('DELETE TASK API ERROR: ', response.data);
        }
        return response.data.message;
    } catch (error) {
        console.error('Error deleting task:', error);
        toast.error('Error In Deleting Tasks')
    } finally {
        toast.dismiss(toastId);
    }
};