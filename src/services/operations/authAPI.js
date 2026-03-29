import { authEndpoints } from "../apis";
import { apiConnector } from "../apiConnector";
import { toast } from "react-toastify";
import { setLoading, setToken, setUserName } from "../../redux/Slices/authSlice";

const {
    SENDOTP_API,
    SIGNUP_API,
    LOGIN_API,
    RESETPASSTOKEN_API,
    RESETPASSWORD_API, 
} = authEndpoints;

export function sendOtp(email, setShowOTPModal) {
    return async (dispatch) => {
        const toastId = toast.loading("Loading...");
        dispatch(setLoading(true));
        try{
            const response = await apiConnector("POST", SENDOTP_API, {
                email,
            })
            console.log('SENDOTP API RESPONSE........', response);
            console.log(response.data.success);
            
            if(!response.data.success) {
                throw new Error(response.data.message);
            }
            toast.success("OTP Sent Successfully!");
            setShowOTPModal(true);
        } catch(error) {
            console.log("SENDOTP API ERROR............", error);
            toast.error("Could Not Send OTP");
        }
        dispatch(setLoading(false));
        toast.dismiss(toastId);  
    }
}

export function signUp(
    accountType, 
    firstName,
    lastName,
    email,
    password,
    confirmPassword,
    otp,
    navigate
) {
    return async (dispatch) => {
        const toastId = toast.loading("Loading...");
        dispatch(setLoading(true)); 
        try{
            const response = await apiConnector("POST", SIGNUP_API, {
                accountType: "User",
                firstName,
                lastName,
                email, 
                password,
                confirmPassword,
                otp,
            })

            console.log('SIGNUP API RESPONSE........', response);

            if(!response.data.success) {
                return toast.error(response.data.message);
            }

            toast.success('Signup Successful');
            navigate('/login');
        }catch(error) {
            console.log("SIGNUP API ERROR............", error)
            toast.error('SIGNUP FAILED')
            navigate("/signup")
        } finally {
            toast.dismiss(toastId);
            dispatch(setLoading(false));
        }
    }
}

export function login(
    email,
    password,
    navigate
) {
    return async (dispatch) => {
        const toastId = toast.loading("Loading...");
        dispatch(setLoading(true));
        try{ 
            const response = await apiConnector("POST", authEndpoints.LOGIN_API, {
                email, 
                password
            });
            console.log('LOGIN API RESPONSE: ', response);

            if(!response.data.success) {
                toast.error(response.data.message);
                return;
            }
            console.log('Login Api Response: ', response.data.user.firstName);
            dispatch(setToken(response.data.token));
            dispatch(setUserName(response.data.user.firstName));
            localStorage.setItem("token", response.data.token);
            localStorage.setItem("userName", JSON.stringify(response.data.user.firstName));
            toast.success('Login Successfully!');

            navigate('/dashboard');
        } catch(error) {
            console.log('LOGIN API ERROR: ', error);
            toast.error('LOGIN FAILED');
        } finally{
            toast.dismiss(toastId);
            dispatch(setLoading(false));
        }
    }
}

export function logout(navigate) {
    return (dispatch) => {
      dispatch(setToken(null))
      dispatch(setUserName(null))
      localStorage.removeItem("token")
      localStorage.removeItem("userName")
      toast.success("Logged Out")
      navigate("/")
    }
  }