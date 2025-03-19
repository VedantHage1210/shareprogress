import React, { useState } from 'react';
import { FiCheck } from 'react-icons/fi';

const Pricing = () => {
  const [annual, setAnnual] = useState(true);
  
  const plans = [
    {
      name: "Free",
      description: "Perfect for individuals just getting started with productivity tracking.",
      price: { monthly: 0, annual: 0 },
      features: [
        "Basic task management",
        "Simple time tracking",
        "Personal dashboard",
        "Up to 3 projects",
        "7-day history"
      ],
      cta: "Get Started",
      highlight: false
    },
    {
      name: "Pro",
      description: "Ideal for professionals seeking advanced productivity tools.",
      price: { monthly: 12, annual: 9 },
      features: [
        "Advanced task management",
        "Detailed time tracking",
        "Focus mode & pomodoro timer",
        "Unlimited projects",
        "Detailed analytics",
        "30-day history",
        "Priority support"
      ],
      cta: "Start Free Trial",
      highlight: true
    },
    {
      name: "Team",
      description: "Perfect for teams looking to boost collective productivity.",
      price: { monthly: 29, annual: 24 },
      features: [
        "Everything in Pro",
        "Team dashboards",
        "Task delegation",
        "Team analytics",
        "Goal sharing",
        "Unlimited history",
        "Admin controls",
        "API access"
      ],
      cta: "Contact Sales",
      highlight: false
    }
  ];

  return (
    // <section id="pricing" className="section bg-secondary-50 dark:bg-secondary-800">
    //   <div className="container-custom">
    //     <div className="text-center max-w-3xl mx-auto mb-16">
    //       <h2 className="heading-lg text-secondary-900 dark:text-white mb-4">Simple, Transparent Pricing</h2>
    //       <p className="text-lg text-secondary-600 dark:text-secondary-300 mb-8">
    //         Choose the plan that fits your needs. All plans include a 14-day free trial.
    //       </p>
          
    //       <div className="flex items-center justify-center mb-8">
    //         <span className={`mr-3 ${annual ? 'text-secondary-600 dark:text-secondary-400' : 'text-secondary-900 dark:text-white font-medium'}`}>Monthly</span>
    //         <button 
    //           onClick={() => setAnnual(!annual)} 
    //           className="relative inline-flex h-6 w-11 items-center rounded-full bg-primary-200 dark:bg-primary-700"
    //         >
    //           <span className="sr-only">Toggle billing frequency</span>
    //           <span 
    //             className={`inline-block h-4 w-4 transform rounded-full bg-white transition ${annual ? 'translate-x-6' : 'translate-x-1' }`} 
    //           />
    //         </button>
    //         <span className={`ml-3 ${annual ? 'text-secondary-900 dark:text-white font-medium' : 'text-secondary-600 dark:text-secondary-400'}`}>
    //           Annual <span className="text-accent-600 dark:text-accent-400 font-medium">(Save 25%)</span>
    //         </span>
    //       </div>
    //     </div>

    //     <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
    //       {plans.map((plan, index) => (
    //         <div 
    //           key={index} 
    //           className={`bg-white dark:bg-secondary-800 rounded-xl overflow-hidden ${plan.highlight ? 'ring-2 ring-primary-500 shadow-lg' : 'border border-gray-200 dark:border-secondary-700 shadow-md'}`}
    //         >
    //           {plan.highlight && (
    //             <div className="bg-primary-500 text-white text-center py-2 font-medium">
    //               Most Popular
    //             </div>
    //           )}
    //           <div className="p-6">
    //             <h3 className="text-xl font-bold text-secondary-900 dark:text-white mb-2">{plan.name}</h3>
    //             <p className="text-secondary-600 dark:text-secondary-400 mb-4">{plan.description}</p>
    //             <div className="mb-6">
    //               <span className="text-4xl font-bold text-secondary-900 dark:text-white">${annual ? plan.price.annual : plan.price.monthly}</span>
    //               <span className="text-secondary-600 dark:text-secondary-400">/month</span>
    //               {annual && plan.price.annual > 0 && (
    //                 <div className="text-sm text-accent-600 dark:text-accent-400 font-medium">Billed annually (${plan.price.annual * 12}/year)</div>
    //               )}
    //             </div>
    //             <a 
    //               href="#" 
    //               className={`block text-center py-3 px-6 rounded-lg font-semibold transition-all duration-200 mb-6 ${
    //                 plan.highlight 
    //                   ? 'bg-primary-600 hover:bg-primary-700 text-white shadow-md hover:shadow-lg' 
    //                   : 'bg-white dark:bg-secondary-700 hover:bg-gray-50 dark:hover:bg-secondary-600 text-primary-600 dark:text-primary-400 border border-primary-200 dark:border-primary-700 hover:border-primary-300 dark:hover:border-primary-600'
    //               }`}
    //             >
    //               {plan.cta}
    //             </a>
    //             <div className="space-y-3">
    //               {plan.features.map((feature, i) => (
    //                 <div key={i} className="flex items-start">
    //                   <FiCheck className="text-accent-500 dark:text-accent-400 mt-1 mr-2 flex-shrink-0" />
    //                   <span className="text-secondary-700 dark:text-secondary-300">{feature}</span>
    //                 </div>
    //               ))}
    //             </div>
    //           </div>
    //         </div>
    //       ))}
    //     </div>

    //     <div className="mt-16 bg-white dark:bg-secondary-800 rounded-xl shadow-md p-8 md:p-12">
    //       <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
    //         <div>
    //           <h3 className="heading-md text-secondary-900 dark:text-white mb-4">Enterprise Solutions</h3>
    //           <p className="text-lg text-secondary-700 dark:text-secondary-300 mb-6">
    //             Need a custom solution for your organization? Our enterprise plan includes advanced features, dedicated support, and custom integrations.
    //           </p>
    //           <ul className="space-y-3 mb-8">
    //             {[
    //               'Custom onboarding and training',
    //               'Dedicated account manager',
    //               'Advanced security features',
    //               'Custom integrations',
    //               'Service level agreement (SLA)',
    //               'Unlimited users and projects'
    //             ].map((item, i) => (
    //               <li key={i} className="flex items-start">
    //                 <span className="inline-flex items-center justify-center h-6 w-6 rounded-full bg-primary-100 dark:bg-primary-900/50 text-primary-700 dark:text-primary-400 mr-3">
    //                   <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
    //                     <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
    //                   </svg>
    //                 </span>
    //                 <span className="text-secondary-700 dark:text-secondary-300">{item}</span>
    //               </li>
    //             ))}
    //           </ul>
    //           <a href="#" className="btn-primary inline-flex">Contact Enterprise Sales</a>
    //         </div>
    //         <div className="bg-secondary-50 dark:bg-secondary-700 rounded-xl p-6">
    //           <h4 className="text-xl font-bold text-secondary-900 dark:text-white mb-4">Some of our Enterprise Clients</h4>
    //           <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
    //             {[1, 2, 3, 4, 5, 6].map((_, i) => (
    //               <div key={i} className="bg-white dark:bg-secondary-600 rounded-lg h-16 flex items-center justify-center">
    //                 <div className="text-secondary-400 dark:text-secondary-300 font-medium">Company {i+1}</div>
    //               </div>
    //             ))}
    //           </div>
    //         </div>
    //       </div>
    //     </div>
    //   </div>
    // </section>
    <div></div>
  );
};

export default Pricing;