import React, { useState } from 'react';
import { FiMapPin, FiPhone, FiMail, FiClock, FiSend, FiCheck } from 'react-icons/fi';

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formError, setFormError] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevData => ({
      ...prevData,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.name || !formData.email || !formData.message) {
      setFormError(true);
      setTimeout(() => setFormError(false), 3000);
      return;
    }
    
    // In a real application, you would send the form data to a server here
    console.log('Form submitted:', formData);
    
    // Show success message
    setFormSubmitted(true);
    
    // Reset form
    setFormData({
      name: '',
      email: '',
      subject: '',
      message: ''
    });
    
    // Hide success message after 5 seconds
    setTimeout(() => setFormSubmitted(false), 5000);
  };

  const contactInfo = [
    {
      icon: <FiMapPin size={24} className="text-primary-600 dark:text-primary-400" />,
      title: "Our Location",
      details: ["123 Productivity Street", "San Francisco, CA 94103", "United States"]
    },
    {
      icon: <FiPhone size={24} className="text-primary-600 dark:text-primary-400" />,
      title: "Phone Numbers",
      details: ["Main: (555) 123-4567", "Support: (555) 987-6543"]
    },
    {
      icon: <FiMail size={24} className="text-primary-600 dark:text-primary-400" />,
      title: "Email Addresses",
      details: ["info@shareprogress.com", "support@shareprogress.com"]
    },
    {
      icon: <FiClock size={24} className="text-primary-600 dark:text-primary-400" />,
      title: "Working Hours",
      details: ["Monday - Friday: 9AM - 6PM", "Saturday: 10AM - 4PM", "Sunday: Closed"]
    }
  ];

  const faqs = [
    {
      question: "How quickly can I expect a response?",
      answer: "We typically respond to all inquiries within 24 hours during business days. For urgent support issues, our premium support team aims to respond within 2 hours."
    },
    {
      question: "Do you offer phone support?",
      answer: "Yes, phone support is available for customers on our Team and Enterprise plans. Free and Pro users can reach us via email or chat support."
    },
    {
      question: "Can I schedule a demo?",
      answer: "Absolutely! You can schedule a personalized demo with one of our product specialists by selecting 'Request Demo' in the form or by emailing demo@shareprogress.com."
    }
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-secondary-900 text-secondary-800 dark:text-white">
      {/* Hero Section */}
      <section className="pt-32 pb-20 md:pt-40 md:pb-28 bg-gradient-to-br from-primary-50 to-white dark:from-secondary-800 dark:to-secondary-900">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="heading-xl text-secondary-900 dark:text-white leading-tight mb-6">
              Get in <span className="text-primary-600 dark:text-primary-400">Touch</span>
            </h1>
            <p className="text-lg md:text-xl text-secondary-600 dark:text-secondary-300 mb-8">
              Have questions about ShareProgress? Want to partner with us? We'd love to hear from you!
            </p>
          </div>
        </div>
      </section>

      {/* Contact Information Section */}
      <section className="section bg-white dark:bg-secondary-900 pb-0">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {contactInfo.map((info, index) => (
              <div key={index} className="card group hover:border-primary-200 dark:hover:border-primary-700 border border-transparent">
                <div className="p-3 bg-primary-50 dark:bg-primary-900/30 rounded-lg inline-block mb-4 group-hover:bg-primary-100 dark:group-hover:bg-primary-800/40 transition-colors">
                  {info.icon}
                </div>
                <h3 className="text-xl font-bold text-secondary-900 dark:text-white mb-3">{info.title}</h3>
                <div className="space-y-1">
                  {info.details.map((detail, i) => (
                    <p key={i} className="text-secondary-600 dark:text-secondary-300">{detail}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="section bg-white dark:bg-secondary-900">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div>
              <h2 className="heading-lg text-secondary-900 dark:text-white mb-6">Send Us a Message</h2>
              <p className="text-secondary-600 dark:text-secondary-300 mb-8">
                Fill out the form below and our team will get back to you as soon as possible. We value your feedback and inquiries.
              </p>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                {formSubmitted && (
                  <div className="bg-accent-100 dark:bg-accent-900/30 text-accent-800 dark:text-accent-300 p-4 rounded-lg flex items-center mb-6">
                    <FiCheck className="mr-2 flex-shrink-0" size={20} />
                    <span>Thank you for your message! We'll be in touch soon.</span>
                  </div>
                )}
                
                {formError && (
                  <div className="bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-300 p-4 rounded-lg mb-6">
                    Please fill out all required fields.
                  </div>
                )}
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-secondary-700 dark:text-secondary-300 mb-2">
                      Your Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 dark:border-secondary-700 bg-white dark:bg-secondary-800 text-secondary-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500 dark:focus:ring-primary-400"
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-secondary-700 dark:text-secondary-300 mb-2">
                      Your Email <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 dark:border-secondary-700 bg-white dark:bg-secondary-800 text-secondary-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500 dark:focus:ring-primary-400"
                      required
                    />
                  </div>
                </div>
                
                <div>
                  <label htmlFor="subject" className="block text-secondary-700 dark:text-secondary-300 mb-2">
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 dark:border-secondary-700 bg-white dark:bg-secondary-800 text-secondary-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500 dark:focus:ring-primary-400"
                  />
                </div>
                
                <div>
                  <label htmlFor="message" className="block text-secondary-700 dark:text-secondary-300 mb-2">
                    Your Message <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows="5"
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 dark:border-secondary-700 bg-white dark:bg-secondary-800 text-secondary-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500 dark:focus:ring-primary-400"
                    required
                  ></textarea>
                </div>
                
                <div>
                  <button
                    type="submit"
                    className="btn-primary flex items-center justify-center"
                  >
                    Send Message
                    <FiSend className="ml-2" />
                  </button>
                </div>
              </form>
            </div>
            
            <div>
              <div className="bg-secondary-50 dark:bg-secondary-800 rounded-xl p-8 mb-8">
                <h3 className="text-xl font-bold text-secondary-900 dark:text-white mb-4">Frequently Asked Questions</h3>
                <div className="space-y-6">
                  {faqs.map((faq, index) => (
                    <div key={index}>
                      <h4 className="font-semibold text-secondary-900 dark:text-white mb-2">{faq.question}</h4>
                      <p className="text-secondary-600 dark:text-secondary-400">{faq.answer}</p>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="rounded-xl overflow-hidden shadow-lg">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d50470.77791667087!2d-122.43149379509717!3d37.77492951312311!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80859a6d00690021%3A0x4a501367f076adff!2sSan%20Francisco%2C%20CA!5e0!3m2!1sen!2sus!4v1652892234257!5m2!1sen!2sus"
                  width="100%"
                  height="400"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="ShareProgress Office Location"
                  className="grayscale hover:grayscale-0 transition-all duration-300"
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section bg-secondary-50 dark:bg-secondary-800">
        <div className="container-custom">
          <div className="bg-gradient-to-r from-primary-50 to-accent-50 dark:from-primary-900/20 dark:to-accent-900/20 rounded-2xl p-8 md:p-12">
            <div className="text-center max-w-3xl mx-auto">
              <h3 className="heading-md text-secondary-900 dark:text-white mb-4">Join Our Newsletter</h3>
              <p className="text-lg text-secondary-700 dark:text-secondary-300 mb-8">
                Stay updated with the latest productivity tips, feature releases, and special offers.
              </p>
              <form className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-grow px-4 py-3 rounded-lg border border-gray-200 dark:border-secondary-700 bg-white dark:bg-secondary-800 text-secondary-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500 dark:focus:ring-primary-400"
                  required
                />
                <button type="submit" className="btn-primary whitespace-nowrap">
                  Subscribe
                </button>
              </form>
              <p className="text-sm text-secondary-600 dark:text-secondary-400 mt-4">
                We respect your privacy. Unsubscribe at any time.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactUs;