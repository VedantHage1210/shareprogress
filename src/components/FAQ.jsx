import React, { useState } from 'react';
import { FiChevronDown, FiChevronUp } from 'react-icons/fi';

const FAQ = () => {
  const faqs = [
    {
      question: "How does ShareProgress help improve productivity?",
      answer: "ShareProgress combines task management, time tracking, focus tools, and analytics to give you a complete productivity system. By organizing your tasks, tracking your time, eliminating distractions during focus sessions, and providing insights into your work patterns, ShareProgress helps you work more efficiently and effectively."
    },
    {
      question: "Can I use ShareProgress with my team?",
      answer: "Absolutely! Our Team and Enterprise plans are designed specifically for collaborative work. You can assign tasks, share progress, set team goals, and analyze team productivity metrics. ShareProgress makes it easy to coordinate work across team members and keep everyone aligned on priorities."
    },
    {
      question: "Is my data secure with ShareProgress?",
      answer: "Yes, we take data security very seriously. ShareProgress uses industry-standard encryption for all data, both in transit and at rest. We implement strict access controls, regular security audits, and follow best practices for data protection. Your productivity data is private and secure."
    },
    {
      question: "Can I integrate ShareProgress with other tools?",
      answer: "Yes, ShareProgress offers integrations with popular productivity and project management tools like Google Calendar, Slack, Trello, Asana, and more. Our API (available on Pro and Team plans) also allows for custom integrations with your existing workflow."
    },
    {
      question: "How does the free trial work?",
      answer: "All paid plans include a 14-day free trial with full access to all features. No credit card is required to start your trial. At the end of the trial period, you can choose to subscribe to continue using premium features or downgrade to our Free plan."
    },
    {
      question: "Can I switch between plans?",
      answer: "Yes, you can upgrade, downgrade, or cancel your plan at any time. When upgrading, you'll get immediate access to new features. When downgrading, you'll retain access to your current plan until the end of your billing cycle."
    }
  ];

  const [openIndex, setOpenIndex] = useState(0);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="section bg-white dark:bg-secondary-900">
      <div className="container-custom">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="heading-lg text-secondary-900 dark:text-white mb-4">Frequently Asked Questions</h2>
          <p className="text-lg text-secondary-600 dark:text-secondary-300">
            Have questions about ShareProgress? Find answers to common questions below.
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div 
                key={index} 
                className={`border rounded-lg overflow-hidden transition-all duration-200 ${openIndex === index ? 'border-primary-200 dark:border-primary-700 shadow-md' : 'border-gray-200 dark:border-secondary-700'}`}
              >
                <button
                  className="flex justify-between items-center w-full p-6 text-left"
                  onClick={() => toggleFAQ(index)}
                >
                  <h3 className="text-lg font-semibold text-secondary-900 dark:text-white">{faq.question}</h3>
                  {openIndex === index ? (
                    <FiChevronUp className="text-primary-600 dark:text-primary-400 flex-shrink-0" />
                  ) : (
                    <FiChevronDown className="text-secondary-600 dark:text-secondary-400 flex-shrink-0" />
                  )}
                </button>
                <div 
                  className={`px-6 transition-all duration-200 overflow-hidden ${
                    openIndex === index ? 'pb-6 max-h-96' : 'max-h-0'
                  }`}
                >
                  <p className="text-secondary-700 dark:text-secondary-300">{faq.answer}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <p className="text-secondary-700 dark:text-secondary-300 mb-4">Still have questions?</p>
            <a href="#" className="btn-secondary inline-flex">
              Contact Support
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;