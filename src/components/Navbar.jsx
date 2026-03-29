import React, { useState, useEffect } from 'react';
import { FiMenu, FiX } from 'react-icons/fi';
import ThemeToggle from './ThemeToggle';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import ProfileDropdown from './ProfileDropdown';
import { logout } from '../services/operations/authAPI';


const Navbar = ({ currentPage, setCurrentPage }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { token } = useSelector((state) => state.auth);
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavigation = (page) => {
    setCurrentPage(page);
    setIsOpen(false);
    window.scrollTo(0, 0);
  };

  return (
    <header className={`fixed top-0 left-0 z-50 right-0 transition-all duration-300 ${isScrolled ? 'bg-white dark:bg-secondary-900 shadow-md py-3' : 'bg-transparent py-5'} h-28`}>
      <div className="container-custom w-full h-full flex flex-col justify-center">
        <nav className="flex items-center justify-between">
          {/* logo */}
          <div className="flex items-center">
            <a
              href="#"
              className="flex items-center"
              onClick={(e) => {
                e.preventDefault();
                handleNavigation('home');
              }}
            >
              <svg className="h-8 w-8 text-primary-600" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
              </svg>
              <span className="ml-2 text-xl font-bold text-secondary-900 dark:text-white">ShareProgress</span>
            </a>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <NavLink to="/" className={({ isActive }) => isActive ? 'text-primary-600 dark:text-primary-400' : 'text-secondary-700 dark:text-secondary-300 hover:text-primary-600 dark:hover:text-primary-400'}>
              <div className={`font-medium transition-colors`}
              >
                Home
              </div>
            </NavLink>
            <NavLink to="/about" className={({ isActive }) => isActive ? 'text-primary-600 dark:text-primary-400' : 'text-secondary-700 dark:text-secondary-300 hover:text-primary-600 dark:hover:text-primary-400'}>
              <div className={`font-medium transition-colors`}
              >
                About Us
              </div>
            </NavLink>
            <NavLink to="/contact" className={({ isActive }) => isActive ? 'text-primary-600 dark:text-primary-400' : 'text-secondary-700 dark:text-secondary-300 hover:text-primary-600 dark:hover:text-primary-400'}>
              <div
                className={`font-medium transition-colors`}
              >
                Contact Us
              </div>
            </NavLink>
            {/* display following links only when you are on home page */}
            {location.pathname === '/' &&
              <>
                <a href="#features" className="text-secondary-700 dark:text-secondary-300 hover:text-primary-600 dark:hover:text-primary-400 font-medium transition-colors">Features</a>
                <a href="#faq" className="text-secondary-700 dark:text-secondary-300 hover:text-primary-600 dark:hover:text-primary-400 font-medium transition-colors">FAQ</a>
              </>
            }

          </div>

          <div className="hidden md:flex items-center space-x-4">
            <ThemeToggle />
            {
              token === null && (
                <NavLink to="/login">
                  <div className="text-secondary-700 dark:text-secondary-300 hover:text-primary-600 dark:hover:text-primary-400 font-medium transition-colors">Login</div>
                </NavLink>
              )
            }

            {token === null && (
              <NavLink to="/signup">
                <div className="btn-primary">Get Started</div>
              </NavLink>
            )}

            {token !== null && <ProfileDropdown />}
          </div>

          {/* Mobile Navigation Toggle */}
          <div className="flex items-center space-x-4 md:hidden">
            <ThemeToggle />
            <button
              className="text-secondary-800 dark:text-white focus:outline-none"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
            </button>
          </div>
        </nav>

        {/* Mobile Navigation Menu */}
        {isOpen && (
          <div className="md:hidden bg-white dark:bg-secondary-800 absolute top-full left-0 right-0 shadow-lg py-4 px-4 transition-all duration-300">
            <div className="flex flex-col space-y-4">
              <NavLink to="/" className={({ isActive }) => isActive ? 'text-primary-600 dark:text-primary-400' : 'text-secondary-700 dark:text-secondary-300 hover:text-primary-600 dark:hover:text-primary-400'}>
                <div className={`font-medium transition-colors py-2`}>
                  Home
                </div>
              </NavLink>
              <NavLink to="/about" className={({ isActive }) => isActive ? 'text-primary-600 dark:text-primary-400' : 'text-secondary-700 dark:text-secondary-300 hover:text-primary-600 dark:hover:text-primary-400'}>
                <div className={`font-medium transition-colors py-2`}>
                  About Us
                </div>
              </NavLink>
              <NavLink to="/contact" className={({ isActive }) => isActive ? 'text-primary-600 dark:text-primary-400' : 'text-secondary-700 dark:text-secondary-300 hover:text-primary-600 dark:hover:text-primary-400'}>
                <div className={`font-medium transition-colors py-2`}>
                  Contact Us
                </div>
              </NavLink>
              {location.pathname === '/' && (
                <>
                  <a href="#features" className="text-secondary-700 dark:text-secondary-300 hover:text-primary-600 dark:hover:text-primary-400 font-medium transition-colors py-2" onClick={() => setIsOpen(false)}>Features</a>
                  <a href="#faq" className="text-secondary-700 dark:text-secondary-300 hover:text-primary-600 dark:hover:text-primary-400 font-medium transition-colors py-2" onClick={() => setIsOpen(false)}>FAQ</a>
                </>
              )}
              {
                token === null &&
                <div className="pt-2 border-t border-gray-200 dark:border-secondary-700">
                  <a href="#" className="block text-secondary-700 dark:text-secondary-300 hover:text-primary-600 dark:hover:text-primary-400 font-medium transition-colors py-2">Login</a>

                  <a href="#" className="block btn-primary mt-3 text-center">Get Started</a>
                </div>
              }
              {
                token !== null &&
                <div className="pt-2 border-t border-gray-200 dark:border-secondary-700">
                  <div onClick={() => {
                    dispatch(logout(navigate))
                  }} className="block text-secondary-700 dark:text-secondary-300 hover:text-primary-600 dark:hover:text-primary-400 font-medium transition-colors py-2">Logout</div>

                  <a href="/dashboard" className="block btn-primary mt-3 text-center">Dashboard</a>
                </div>
              }
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;