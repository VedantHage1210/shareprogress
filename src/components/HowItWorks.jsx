import React from 'react';

const HowItWorks = () => {
  const steps = [
    {
      number: "01",
      title: "Sign Up & Set Goals",
      description: "Create your account and define your productivity goals. What do you want to achieve? Set measurable targets for your work and personal projects.",
      image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
    },
    {
      number: "02",
      title: "Organize Your Tasks",
      description: "Break down your goals into manageable tasks. Organize them by project, priority, and deadline to create a clear roadmap for success.",
      image: "https://images.unsplash.com/photo-1507925921958-8a62f3d1a50d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2076&q=80"
    },
    {
      number: "03",
      title: "Track Your Progress",
      description: "Monitor your productivity metrics and task completion. Visualize your progress and identify areas for improvement.",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2015&q=80"
    },
    {
      number: "04",
      title: "Optimize & Improve",
      description: "Review your performance analytics and adjust your strategies. Continuously refine your workflow to maximize productivity.",
      image: "https://images.unsplash.com/photo-1553877522-43269d4ea984?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
    }
  ];

  return (
    <section id="how-it-works" className="section bg-secondary-50 dark:bg-secondary-800">
      <div className="container-custom">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="heading-lg text-secondary-900 dark:text-white mb-4">How ShareProgress Works</h2>
          <p className="text-lg text-secondary-600 dark:text-secondary-300">
            Our simple four-step process helps you transform your productivity habits and achieve more in less time.
          </p>
        </div>

        <div className="space-y-20">
          {steps.map((step, index) => (
            <div key={index} className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${index % 2 !== 0 ? 'lg:grid-flow-dense' : ''}`}>
              <div className={index % 2 !== 0 ? 'lg:col-start-2' : ''}>
                <div className="inline-block bg-primary-100 dark:bg-primary-900/50 text-primary-700 dark:text-primary-400 font-bold text-lg px-4 py-1 rounded-full mb-4">
                  Step {step.number}
                </div>
                <h3 className="heading-md text-secondary-900 dark:text-white mb-4">{step.title}</h3>
                <p className="text-lg text-secondary-600 dark:text-secondary-300 mb-6">{step.description}</p>
                
                {index === 0 && (
                  <div className="bg-white dark:bg-secondary-700 p-4 rounded-lg shadow-md border border-gray-100 dark:border-secondary-600 mb-6">
                    <h4 className="font-bold text-secondary-900 dark:text-white mb-2">Example Goal</h4>
                    <div className="space-y-3">
                      <div className="flex items-center">
                        <div className="h-2 w-2 bg-primary-500 rounded-full mr-2"></div>
                        <span className="text-secondary-700 dark:text-secondary-300">Complete website redesign by end of quarter</span>
                      </div>
                      <div className="flex items-center">
                        <div className="h-2 w-2 bg-accent-500 rounded-full mr-2"></div>
                        <span className="text-secondary-700 dark:text-secondary-300">Read 2 books per month on UX design</span>
                      </div>
                      <div className="flex items-center">
                        <div className="h-2 w-2 bg-yellow-500 rounded-full mr-2"></div>
                        <span className="text-secondary-700 dark:text-secondary-300">Maintain 4 hours of deep work daily</span>
                      </div>
                    </div>
                  </div>
                )}
                
                {index === 1 && (
                  <div className="flex space-x-3 mb-6">
                    <div className="bg-white dark:bg-secondary-700 p-3 rounded-lg shadow-sm border border-gray-100 dark:border-secondary-600 flex-1">
                      <div className="text-xs font-medium text-secondary-500 dark:text-secondary-400 mb-1">High Priority</div>
                      <div className="text-sm font-medium text-secondary-900 dark:text-white">Finalize homepage design</div>
                    </div>
                    <div className="bg-white dark:bg-secondary-700 p-3 rounded-lg shadow-sm border border-gray-100 dark:border-secondary-600 flex-1">
                      <div className="text-xs font-medium text-secondary-500 dark:text-secondary-400 mb-1">Medium Priority</div>
                      <div className="text-sm font-medium text-secondary-900 dark:text-white">Write content for blog</div>
                    </div>
                    <div className="bg-white dark:bg-secondary-700 p-3 rounded-lg shadow-sm border border-gray-100 dark:border-secondary-600 flex-1">
                      <div className="text-xs font-medium text-secondary-500 dark:text-secondary-400 mb-1">Low Priority</div>
                      <div className="text-sm font-medium text-secondary-900 dark:text-white">Research competitors</div>
                    </div>
                  </div>
                )}
                
                <a href="#" className="text-primary-600 dark:text-primary-400 font-medium hover:text-primary-700 dark:hover:text-primary-300 inline-flex items-center">
                  Learn more
                  <svg className="ml-1 h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </a>
              </div>
              
              <div className={`relative ${index % 2 !== 0 ? 'lg:col-start-1' : ''}`}>
                <img 
                  src={step.image} 
                  alt={step.title} 
                  className="rounded-xl shadow-lg w-full"
                />
                {index === 2 && (
                  <div className="absolute -bottom-6 -right-6 bg-white dark:bg-secondary-700 rounded-lg shadow-lg p-4 max-w-xs">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium text-secondary-900 dark:text-white">Weekly Progress</span>
                      <span className="text-accent-600 dark:text-accent-400 font-medium">+24%</span>
                    </div>
                    <div className="h-2 bg-gray-200 dark:bg-secondary-600 rounded-full mb-2">
                      <div className="h-2 bg-accent-500 rounded-full" style={{width: '75%'}}></div>
                    </div>
                    <div className="text-sm text-secondary-600 dark:text-secondary-400">75% of weekly goals completed</div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;