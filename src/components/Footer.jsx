import React from 'react';
import { FiTwitter, FiInstagram, FiLinkedin, FiFacebook, FiYoutube } from 'react-icons/fi';

const Footer = ({ setCurrentPage }) => {
  const handleNavigation = (page) => {
    setCurrentPage(page);
    window.scrollTo(0, 0);
  };

  return (
    <footer className="bg-secondary-900 text-white pt-16 pb-8">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          <div className="lg:col-span-2">
            <div className="flex items-center mb-4">
              <svg className="h-8 w-8 text-primary-500 dark:text-primary-400" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
              </svg>
              <span className="ml-2 text-xl font-bold">ShareProgress</span>
            </div>
            <p className="text-secondary-300 mb-6 max-w-md">
              ShareProgress helps individuals and teams boost productivity, maintain focus, and achieve their goals through powerful task management and analytics.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-secondary-400 hover:text-primary-500 dark:hover:text-primary-400 transition-colors">
                <FiTwitter size={20} />
              </a>
              <a href="#" className="text-secondary-400 hover:text-primary-500 dark:hover:text-primary-400 transition-colors">
                <FiLinkedin size={20} />
              </a>
              <a href="#" className="text-secondary-400 hover:text-primary-500 dark:hover:text-primary-400 transition-colors">
                <FiFacebook size={20} />
              </a>
              <a href="#" className="text-secondary-400 hover:text-primary-500 dark:hover:text-primary-400 transition-colors">
                <FiInstagram size={20} />
              </a>
              <a href="#" className="text-secondary-400 hover:text-primary-500 dark:hover:text-primary-400 transition-colors">
                <FiYoutube size={20} />
              </a>
            </div>
          </div>
          
          <div>
            <h3 className="font-bold text-lg mb-4">Product</h3>
            <ul className="space-y-3">
              <li><a href="#features" className="text-secondary-300 hover:text-primary-400 transition-colors">Features</a></li>
              <li><a href="#pricing" className="text-secondary-300 hover:text-primary-400 transition-colors">Pricing</a></li>
              <li><a href="#" className="text-secondary-300 hover:text-primary-400 transition-colors">Integrations</a></li>
              <li><a href="#" className="text-secondary-300 hover:text-primary-400 transition-colors">Changelog</a></li>
              <li><a href="#" className="text-secondary-300 hover:text-primary-400 transition-colors">Roadmap</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-bold text-lg mb-4">Resources</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-secondary-300 hover:text-primary-400 transition-colors">Blog</a></li>
              <li><a href="#" className="text-secondary-300 hover:text-primary-400 transition-colors">Guides</a></li>
              <li><a href="#" className="text-secondary-300 hover:text-primary-400 transition-colors">Help Center</a></li>
              <li><a href="#" className="text-secondary-300 hover:text-primary-400 transition-colors">Webinars</a></li>
              <li><a href="#" className="text-secondary-300 hover:text-primary-400 transition-colors">API Docs</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-bold text-lg mb-4">Company</h3>
            <ul className="space-y-3">
              <li>
                <a 
                  href="#" 
                  className="text-secondary-300 hover:text-primary-400 transition-colors"
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavigation('about');
                  }}
                >
                  About Us
                </a>
              </li>
              <li><a href="#" className="text-secondary-300 hover:text-primary-400 transition-colors">Careers</a></li>
              <li>
                <a 
                  href="#" 
                  className="text-secondary-300 hover:text-primary-400 transition-colors"
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavigation('contact');
                  }}
                >
                  Contact Us
                </a>
              </li>
              <li><a href="#" className="text-secondary-300 hover:text-primary-400 transition-colors">Privacy</a></li>
              <li><a href="#" className="text-secondary-300 hover:text-primary-400 transition-colors">Terms</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-secondary-800 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-secondary-400 text-sm mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} ShareProgress. All rights reserved.
          </p>
          <div className="flex space-x-6">
            <a href="#" className="text-secondary-400 hover:text-primary-400 text-sm transition-colors">Privacy Policy</a>
            <a href="#" className="text-secondary-400 hover:text-primary-400 text-sm transition-colors">Terms of Service</a>
            <a href="#" className="text-secondary-400 hover:text-primary-400 text-sm transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;