import React from 'react';
import { FiUsers, FiTarget, FiTrendingUp, FiAward, FiHeart, FiGlobe } from 'react-icons/fi';

const AboutUs = () => {
  const team = [
    {
      name: "Sarah Johnson",
      role: "Founder & CEO",
      bio: "Former productivity consultant with 10+ years of experience helping professionals optimize their workflows.",
      image: "https://randomuser.me/api/portraits/women/32.jpg"
    },
    {
      name: "Michael Chen",
      role: "CTO",
      bio: "Software engineer with a passion for creating tools that help people work smarter, not harder.",
      image: "https://randomuser.me/api/portraits/men/46.jpg"
    },
    {
      name: "Emily Rodriguez",
      role: "Head of Product",
      bio: "UX specialist focused on creating intuitive, distraction-free productivity experiences.",
      image: "https://randomuser.me/api/portraits/women/65.jpg"
    },
    {
      name: "David Wilson",
      role: "Head of Marketing",
      bio: "Digital marketing expert who believes in the power of productivity to transform lives.",
      image: "https://randomuser.me/api/portraits/men/22.jpg"
    }
  ];

  const values = [
    {
      icon: <FiUsers size={24} className="text-primary-600 dark:text-primary-400" />,
      title: "User-Centered",
      description: "We put our users at the center of everything we do, designing features based on real productivity challenges."
    },
    {
      icon: <FiTarget size={24} className="text-primary-600 dark:text-primary-400" />,
      title: "Focus-Driven",
      description: "We believe in the power of focused work and design our tools to eliminate distractions and promote deep work."
    },
    {
      icon: <FiTrendingUp size={24} className="text-primary-600 dark:text-primary-400" />,
      title: "Continuous Improvement",
      description: "We're constantly evolving our platform based on research, user feedback, and productivity science."
    },
    {
      icon: <FiAward size={24} className="text-primary-600 dark:text-primary-400" />,
      title: "Excellence",
      description: "We strive for excellence in every aspect of our product and service, never settling for 'good enough'."
    },
    {
      icon: <FiHeart size={24} className="text-primary-600 dark:text-primary-400" />,
      title: "Work-Life Balance",
      description: "We believe productivity should enhance life, not consume it. Our tools help users work efficiently and disconnect completely."
    },
    {
      icon: <FiGlobe size={24} className="text-primary-600 dark:text-primary-400" />,
      title: "Global Mindset",
      description: "We embrace diverse perspectives and design for productivity needs across different cultures and work styles."
    }
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-secondary-900 text-secondary-800 dark:text-white">
      {/* Hero Section */}
      <section className="pt-32 pb-20 md:pt-40 md:pb-28 bg-gradient-to-br from-primary-50 to-white dark:from-secondary-800 dark:to-secondary-900">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="heading-xl text-secondary-900 dark:text-white leading-tight mb-6">
              About <span className="text-primary-600 dark:text-primary-400">ShareProgress</span>
            </h1>
            <p className="text-lg md:text-xl text-secondary-600 dark:text-secondary-300 mb-8">
              We're on a mission to help individuals and teams achieve more through better focus, 
              smarter task management, and data-driven productivity insights.
            </p>
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="section bg-white dark:bg-secondary-900">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="heading-lg text-secondary-900 dark:text-white mb-6">Our Story</h2>
              <div className="space-y-4 text-secondary-700 dark:text-secondary-300">
                <p>
                  ShareProgress began in 2022 when our founder, Sarah Johnson, became frustrated with the fragmented 
                  nature of productivity tools. As a productivity consultant, she saw clients struggling with 
                  too many apps, none of which provided a complete picture of their work habits or progress.
                </p>
                <p>
                  Sarah envisioned a unified platform that would combine task management, focus tools, and 
                  analytics to give users a comprehensive productivity system. She partnered with Michael Chen, 
                  a software engineer with similar frustrations, and ShareProgress was born.
                </p>
                <p>
                  What started as a simple task tracker has evolved into a complete productivity ecosystem 
                  used by thousands of professionals worldwide. Our team has grown, but our mission remains 
                  the same: to help people work smarter, maintain focus, and achieve their goals.
                </p>
              </div>
            </div>
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80" 
                alt="Team collaboration" 
                className="rounded-xl shadow-lg"
              />
              <div className="absolute -bottom-6 -right-6 bg-white dark:bg-secondary-800 rounded-lg shadow-lg p-4 max-w-xs">
                <div className="text-sm text-secondary-600 dark:text-secondary-400 mb-1">Founded in</div>
                <div className="text-3xl font-bold text-primary-600 dark:text-primary-400">2022</div>
                <div className="text-sm text-secondary-600 dark:text-secondary-400">San Francisco, CA</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values Section */}
      <section className="section bg-secondary-50 dark:bg-secondary-800">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="heading-lg text-secondary-900 dark:text-white mb-4">Our Values</h2>
            <p className="text-lg text-secondary-600 dark:text-secondary-300">
              These core principles guide everything we do at ShareProgress, from product development to customer support.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <div key={index} className="card group hover:border-primary-200 dark:hover:border-primary-700 border border-transparent">
                <div className="p-3 bg-primary-50 dark:bg-primary-900/30 rounded-lg inline-block mb-4 group-hover:bg-primary-100 dark:group-hover:bg-primary-800/40 transition-colors">
                  {value.icon}
                </div>
                <h3 className="text-xl font-bold text-secondary-900 dark:text-white mb-3">{value.title}</h3>
                <p className="text-secondary-600 dark:text-secondary-300">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="section bg-white dark:bg-secondary-900">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="heading-lg text-secondary-900 dark:text-white mb-4">Meet Our Team</h2>
            <p className="text-lg text-secondary-600 dark:text-secondary-300">
              The passionate people behind ShareProgress who are dedicated to helping you achieve your productivity goals.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <div key={index} className="bg-white dark:bg-secondary-800 rounded-xl shadow-md overflow-hidden group">
                <div className="relative overflow-hidden">
                  <img 
                    src={member.image} 
                    alt={member.name} 
                    className="w-full h-64 object-cover object-center group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                    <div className="p-4">
                      <div className="flex space-x-3">
                        <a href="#" className="text-white hover:text-primary-400 transition-colors">
                          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                            <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
                          </svg>
                        </a>
                        <a href="#" className="text-white hover:text-primary-400 transition-colors">
                          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                            <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                          </svg>
                        </a>
                        <a href="#" className="text-white hover:text-primary-400 transition-colors">
                          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                            <path fillRule="evenodd" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10c5.51 0 10-4.48 10-10S17.51 2 12 2zm6.605 4.61a8.502 8.502 0 011.93 5.314c-.281-.054-3.101-.629-5.943-.271-.065-.141-.12-.293-.184-.445a25.416 25.416 0 00-.564-1.236c3.145-1.28 4.577-3.124 4.761-3.362zM12 3.475c2.17 0 4.154.813 5.662 2.148-.152.216-1.443 1.941-4.48 3.08-1.399-2.57-2.95-4.675-3.189-5A8.687 8.687 0 0112 3.475zm-3.633.803a53.896 53.896 0 013.167 4.935c-3.992 1.063-7.517 1.04-7.896 1.04a8.581 8.581 0 014.729-5.975zM3.453 12.01v-.26c.37.01 4.512.065 8.775-1.215.25.477.477.965.694 1.453-.109.033-.228.065-.336.098-4.404 1.42-6.747 5.303-6.942 5.629a8.522 8.522 0 01-2.19-5.705zM12 20.547a8.482 8.482 0 01-5.239-1.8c.152-.315 1.888-3.656 6.703-5.337.022-.01.033-.01.054-.022a35.318 35.318 0 011.823 6.475 8.4 8.4 0 01-3.341.684zm4.761-1.465c-.086-.52-.542-3.015-1.659-6.084 2.679-.423 5.022.271 5.314.369a8.468 8.468 0 01-3.655 5.715z" clipRule="evenodd" />
                          </svg>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-bold text-xl text-secondary-900 dark:text-white">{member.name}</h3>
                  <p className="text-primary-600 dark:text-primary-400 mb-3">{member.role}</p>
                  <p className="text-secondary-600 dark:text-secondary-400">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="section bg-secondary-50 dark:bg-secondary-800">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white dark:bg-secondary-700 rounded-xl p-6 text-center shadow-md">
              <div className="text-4xl font-bold text-primary-600 dark:text-primary-400 mb-2">10,000+</div>
              <p className="text-secondary-700 dark:text-secondary-300">Active Users</p>
            </div>
            <div className="bg-white dark:bg-secondary-700 rounded-xl p-6 text-center shadow-md">
              <div className="text-4xl font-bold text-primary-600 dark:text-primary-400 mb-2">25+</div>
              <p className="text-secondary-700 dark:text-secondary-300">Team Members</p>
            </div>
            <div className="bg-white dark:bg-secondary-700 rounded-xl p-6 text-center shadow-md">
              <div className="text-4xl font-bold text-primary-600 dark:text-primary-400 mb-2">15M+</div>
              <p className="text-secondary-700 dark:text-secondary-300">Tasks Completed</p>
            </div>
            <div className="bg-white dark:bg-secondary-700 rounded-xl p-6 text-center shadow-md">
              <div className="text-4xl font-bold text-primary-600 dark:text-primary-400 mb-2">4.8/5</div>
              <p className="text-secondary-700 dark:text-secondary-300">User Rating</p>
            </div>
          </div>
        </div>
      </section>

      {/* Join Us Section */}
      <section className="section bg-white dark:bg-secondary-900">
        <div className="container-custom">
          <div className="bg-gradient-to-r from-primary-50 to-accent-50 dark:from-primary-900/20 dark:to-accent-900/20 rounded-2xl p-8 md:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
              <div>
                <h3 className="heading-md text-secondary-900 dark:text-white mb-4">Join Our Team</h3>
                <p className="text-lg text-secondary-700 dark:text-secondary-300 mb-6">
                  We're always looking for talented individuals who are passionate about productivity and helping others achieve their goals.
                </p>
                <ul className="space-y-3 mb-8">
                  {['Flexible remote work', 'Competitive compensation', 'Health and wellness benefits', 'Professional development'].map((item, i) => (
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
                <a href="#" className="btn-primary inline-flex">View Open Positions</a>
              </div>
              <div className="relative">
                <img 
                  src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2071&q=80" 
                  alt="Team members collaborating" 
                  className="rounded-xl shadow-lg"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutUs;