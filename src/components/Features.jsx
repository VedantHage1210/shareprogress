import React from 'react';
import { FiClock, FiCheckSquare, FiBarChart2, FiBell, FiUsers, FiTarget } from 'react-icons/fi';

const Features = () => {
  const features = [
    {
      icon: <FiClock size={24} className="text-primary-600 dark:text-primary-400" />,
      title: "Time Tracking",
      description: "Track your work hours and analyze how you spend your time to optimize productivity."
    },
    {
      icon: <FiCheckSquare size={24} className="text-primary-600 dark:text-primary-400" />,
      title: "Task Management",
      description: "Create, organize, and prioritize tasks with intuitive drag-and-drop interfaces."
    },
    {
      icon: <FiBarChart2 size={24} className="text-primary-600 dark:text-primary-400" />,
      title: "Progress Analytics",
      description: "Visualize your productivity patterns with detailed charts and reports."
    },
    {
      icon: <FiBell size={24} className="text-primary-600 dark:text-primary-400" />,
      title: "Smart Reminders",
      description: "Get timely notifications for upcoming deadlines and scheduled focus sessions."
    },
    {
      icon: <FiUsers size={24} className="text-primary-600 dark:text-primary-400" />,
      title: "Team Collaboration",
      description: "Share progress, assign tasks, and collaborate seamlessly with your team."
    },
    {
      icon: <FiTarget size={24} className="text-primary-600 dark:text-primary-400" />,
      title: "Goal Setting",
      description: "Set SMART goals and track your progress toward achieving them over time."
    }
  ];

  return (
    <section id="features" className="section bg-white dark:bg-secondary-900">
      <div className="container-custom">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="heading-lg text-secondary-900 dark:text-white mb-4">Powerful Features to Boost Your Productivity</h2>
          <p className="text-lg text-secondary-600 dark:text-secondary-300">
            ShareProgress combines powerful tools to help you stay focused, manage tasks efficiently, and achieve your goals faster.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="card group hover:border-primary-200 dark:hover:border-primary-700 border border-transparent">
              <div className="p-3 bg-primary-50 dark:bg-primary-900/30 rounded-lg inline-block mb-4 group-hover:bg-primary-100 dark:group-hover:bg-primary-800/40 transition-colors">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-secondary-900 dark:text-white mb-3">{feature.title}</h3>
              <p className="text-secondary-600 dark:text-secondary-300">{feature.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-20 bg-gradient-to-r from-primary-50 to-accent-50 dark:from-primary-900/20 dark:to-accent-900/20 rounded-2xl p-8 md:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div>
              <h3 className="heading-md text-secondary-900 dark:text-white mb-4">Focus Mode</h3>
              <p className="text-lg text-secondary-700 dark:text-secondary-300 mb-6">
                Eliminate distractions and boost your concentration with our specialized Focus Mode. Set custom focus sessions, block distracting websites, and track your deep work hours.
              </p>
              <ul className="space-y-3 mb-8">
                {['Pomodoro timer integration', 'Website blocker', 'Focus music playlists', 'Deep work analytics'].map((item, i) => (
                  <li key={i} className="flex items-start">
                    <span className="inline-flex items-center justify-center h-6 w-6 rounded-full bg-accent-100 dark:bg-accent-900/50 text-accent-700 dark:text-accent-300 mr-3">
                      <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </span>
                    <span className="text-secondary-700 dark:text-secondary-300">{item}</span>
                  </li>
                ))}
              </ul>
              <a href="#" className="btn-primary inline-flex">Try Focus Mode</a>
            </div>
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80" 
                alt="Focus Mode" 
                className="rounded-xl shadow-lg"
              />
              <div className="absolute -bottom-6 -right-6 bg-white dark:bg-secondary-800 rounded-lg shadow-lg p-4 max-w-xs">
                <div className="flex items-center mb-2">
                  <div className="h-3 w-3 bg-accent-500 rounded-full mr-2"></div>
                  <span className="font-medium text-secondary-900 dark:text-white">Focus Session Active</span>
                </div>
                <div className="text-2xl font-bold text-secondary-900 dark:text-white">25:00</div>
                <div className="text-sm text-secondary-600 dark:text-secondary-400">Deep Work Session</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;