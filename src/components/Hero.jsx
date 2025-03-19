import React from 'react';
import { FiArrowRight, FiCheckCircle } from 'react-icons/fi';

const Hero = () => {
  return (
    <section className="pt-32 pb-20 md:pt-40 md:pb-28 bg-gradient-to-br from-primary-50 to-white dark:from-secondary-800 dark:to-secondary-900">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="max-w-xl">
            <h1 className="heading-xl text-secondary-900 dark:text-white leading-tight mb-6">
              Boost Your Productivity & 
              <span className="text-primary-600 dark:text-primary-400"> Stay Focused</span>
            </h1>
            <p className="text-lg md:text-xl text-secondary-600 dark:text-secondary-300 mb-8">
              ShareProgress helps you manage tasks, track goals, and maintain focus with powerful productivity tools designed for individuals and teams.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <a href="#" className="btn-primary flex items-center justify-center">
                Get Started Free
                <FiArrowRight className="ml-2" />
              </a>
              <a href="#how-it-works" className="btn-secondary flex items-center justify-center">
                See How It Works
              </a>
            </div>
            
            <div className="space-y-3">
              <div className="flex items-center">
                <FiCheckCircle className="text-accent-500 mr-2" size={20} />
                <p className="text-secondary-700 dark:text-secondary-300">No credit card required</p>
              </div>
              <div className="flex items-center">
                <FiCheckCircle className="text-accent-500 mr-2" size={20} />
                <p className="text-secondary-700 dark:text-secondary-300">14-day free trial on all plans</p>
              </div>
              <div className="flex items-center">
                <FiCheckCircle className="text-accent-500 mr-2" size={20} />
                <p className="text-secondary-700 dark:text-secondary-300">Cancel anytime</p>
              </div>
            </div>
          </div>
          
          <div className="relative">
            <div className="relative z-10 bg-white dark:bg-secondary-800 rounded-xl shadow-custom overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80" 
                alt="ShareProgress Dashboard" 
                className="w-full h-auto rounded-t-xl"
              />
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-bold text-lg text-secondary-900 dark:text-white">Your Productivity Dashboard</h3>
                  <span className="bg-accent-100 dark:bg-accent-900 text-accent-700 dark:text-accent-300 text-sm font-medium px-3 py-1 rounded-full">87% Complete</span>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-secondary-700 dark:text-secondary-300">Daily Focus Time</span>
                    <span className="font-medium text-secondary-900 dark:text-white">3h 45m</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-secondary-700 dark:text-secondary-300">Tasks Completed</span>
                    <span className="font-medium text-secondary-900 dark:text-white">12/15</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-secondary-700 dark:text-secondary-300">Productivity Score</span>
                    <span className="font-medium text-secondary-900 dark:text-white">92%</span>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Decorative elements */}
            <div className="absolute -top-6 -right-6 w-32 h-32 bg-primary-200 dark:bg-primary-800 rounded-full opacity-50 blur-xl"></div> 
            <div className="absolute -bottom-8 -left-8 w-40 h-40 bg-accent-200 dark:bg-accent-800 rounded-full opacity-50 blur-xl"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;