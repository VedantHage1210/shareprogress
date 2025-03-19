import React from 'react';
import { FiArrowRight } from 'react-icons/fi';

const CTA = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-primary-600 to-primary-800 dark:from-primary-800 dark:to-primary-900 text-white">
      <div className="container-custom">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="heading-lg mb-6">Ready to Boost Your Productivity?</h2>
          <p className="text-xl text-primary-100 mb-10 max-w-2xl mx-auto">
            Join thousands of professionals who use ShareProgress to achieve more, stay focused, and reach their goals faster.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <a href="#" className="bg-white hover:bg-gray-50 text-primary-700 font-semibold py-3 px-8 rounded-lg transition-all duration-200 shadow-md hover:shadow-lg flex items-center justify-center">
              Start Free Trial
              <FiArrowRight className="ml-2" />
            </a>
            <a href="#" className="bg-primary-700 hover:bg-primary-800 dark:bg-primary-800 dark:hover:bg-primary-700 text-white font-semibold py-3 px-8 rounded-lg border border-primary-500 transition-all duration-200 shadow-md hover:shadow-lg flex items-center justify-center">
              Schedule Demo
            </a>
          </div>
          
          <div className="flex items-center justify-center space-x-8">
            <div className="flex -space-x-2">
              {[1, 2, 3, 4, 5].map((_, i) => (
                <img 
                  key={i}
                  src={`https://randomuser.me/api/portraits/${i % 2 === 0 ? 'women' : 'men'}/${20 + i}.jpg`}
                  alt="User avatar"
                  className="h-10 w-10 rounded-full border-2 border-primary-600 dark:border-primary-700"
                />
              ))}
            </div>
            <div className="text-primary-100">
              <span className="font-bold text-white">10,000+</span> users already joined
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;