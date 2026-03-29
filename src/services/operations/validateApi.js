import { setLoading, setUserName } from "../../redux/Slices/authSlice";
import { apiConnector } from "../apiConnector";


export const validateToken = async (token) => {
  try {
    console.log('Token value: ', token);
    const response = await apiConnector("GET", "http://localhost:4000/api/auth/validate-token", null, {
      Authorization: `Bearer ${token}`,
    });
    console.log('Validate api response: ', response.data);
    return response.data;
  } catch (error) {
    console.error("Error fetching analytics data:", error);
    throw error;
  }
};