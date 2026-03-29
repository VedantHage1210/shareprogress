import { apiConnector } from "../apiConnector";
import { toast } from "react-toastify";
import { analyticsEndpoints } from "../apis"; 

const { ANALYTICS_BASE_URL } = analyticsEndpoints;

export const getAnalyticsData = async (token) => {
  try {
    const response = await apiConnector("GET", ANALYTICS_BASE_URL, null, {
      Authorization: `Bearer ${token}`,
    });
    return response.data;
  } catch (error) {
    console.error("Error fetching analytics data:", error);
    toast.error("Failed to fetch analytics data");
    throw error;
  }
};
