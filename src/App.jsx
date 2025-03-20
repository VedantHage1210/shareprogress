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
import { Route, Routes } from "react-router-dom";



function App() {
  const { darkMode } = useTheme();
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

      <Footer />
    </div>
  );
}

export default App;
