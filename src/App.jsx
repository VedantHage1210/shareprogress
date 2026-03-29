import "./App.css";
import AboutUs from "./pages/AboutUs";
import { useTheme } from "./context/ThemeContext";
import ContactUs from "./pages/ContactUs";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import SignUp from "./pages/SignUp";
import Login from "./pages/Login";
import Dashboard from './components/dashboard/Dashboard'
import { HomePage } from "./pages/HomePage";
import { Route, Routes, useNavigate } from "react-router-dom";
import { setUserName } from "./redux/Slices/authSlice";
import { useEffect, useState } from "react";
import { validateToken } from "./services/operations/validateApi";
import { useDispatch } from "react-redux";


function App() {
  const { darkMode } = useTheme();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();

  useEffect(() => {
    const checkToken = async () => {
      const token = localStorage.getItem("token");

      if(token) {
        try {
          const response = await validateToken(token);
          if(!response.success) {
            localStorage.removeItem('token');
            localStorage.removeItem('userName');
            navigate('/login');
            return;
          }
          dispatch(setUserName(response.user.firstName));
        }catch(err) {
          console.log('Error Validating token: ', err);
          localStorage.removeItem('token');
          localStorage.removeItem('userName');
          navigate('/login');
        }
      }

      setLoading(false);
    };
    checkToken();
  }, [navigate]);
  
  return (
    <div className={`min-h-screen ${darkMode ? 'dark' : ''} bg-white dark:bg-secondary-900 text-secondary-800 dark:text-white`}>
      <Navbar />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/login" element={<Login />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/contact" element={<ContactUs />} />
        <Route path='/dashboard' element={<Dashboard />} />
      </Routes>

    </div>
  );
}

export default App;
