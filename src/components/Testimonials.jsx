import React from 'react';
import { FiStar } from 'react-icons/fi';

const Testimonials = () => {
  const testimonials = [
    {
      content: "ShareProgress transformed how I manage my freelance projects. The focus timer and task management features helped me increase my billable hours by 30%.",
      author: "Sarah Johnson",
      role: "Freelance Designer",
      avatar: "https://randomuser.me/api/portraits/women/32.jpg",
      rating: 5
    },
    {
      content: "As a software developer, I juggle multiple projects simultaneously. ShareProgress helps me stay organized and focused on what matters most. The analytics are incredibly insightful.",
      author: "Michael Chen",
      role: "Senior Developer",
      avatar: "https://randomuser.me/api/portraits/men/46.jpg",
      rating: 5
    },
    {
      content: "Our marketing team's productivity increased dramatically after adopting ShareProgress. The collaboration features make it easy to coordinate campaigns across our global team.",
      author: "Emily Rodriguez",
      role: "Marketing Director",
      avatar: "https://randomuser.me/api/portraits/women/65.jpg",
      rating: 5
    },
    {
      content: "I've tried dozens of productivity apps, but ShareProgress is the only one that stuck. The interface is intuitive, and the progress tracking keeps me motivated.",
      author: "David Wilson",
      role: "Product Manager",
      avatar: "https://randomuser.me/api/portraits/men/22.jpg",
      rating: 4
    },
    {
      content: "ShareProgress helped me overcome procrastination and develop better work habits. The focus sessions and analytics have been game-changers for my productivity.",
      author: "Lisa Thompson",
      role: "Content Creator",
      avatar: "https://randomuser.me/api/portraits/women/17.jpg",
      rating: 5
    },
    {
      content: "Managing a remote team became so much easier with ShareProgress. We can track progress, assign tasks, and celebrate wins all in one place.",
      author: "James Peterson",
      role: "Team Lead",
      avatar: "https://randomuser.me/api/portraits/men/32.jpg",
      rating: 5
    }
  ];

  return (
    <section className="section bg-white dark:bg-secondary-900">
      <div className="container-custom">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="heading-lg text-secondary-900 dark:text-white mb-4">Loved by Productive People</h2>
          <p className="text-lg text-secondary-600 dark:text-secondary-300">
            Thousands of professionals use ShareProgress to boost their productivity and achieve their goals. Here's what they have to say.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-white dark:bg-secondary-800 rounded-xl shadow-md p-6 border border-gray-100 dark:border-secondary-700">
              <div className="flex mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <FiStar key={i} className="text-yellow-400 fill-current" size={20} />
                ))}
                {[...Array(5 - testimonial.rating)].map((_, i) => (
                  <FiStar key={i + testimonial.rating} className="text-gray-300 dark:text-gray-600" size={20} />
                ))}
              </div>
              <p className="text-secondary-700 dark:text-secondary-300 mb-6">"{testimonial.content}"</p>
              <div className="flex items-center">
                <img 
                  src={testimonial.avatar} 
                  alt={testimonial.author} 
                  className="h-12 w-12 rounded-full mr-4"
                />
                <div>
                  <h4 className="font-bold text-secondary-900 dark:text-white">{testimonial.author}</h4>
                  <p className="text-secondary-600 dark:text-secondary-400 text-sm">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-primary-50 dark:bg-primary-900/20 rounded-2xl p-8 md:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div>
              <h3 className="heading-md text-secondary-900 dark:text-white mb-4">Join Thousands of Productive Professionals</h3>
              <p className="text-lg text-secondary-700 dark:text-secondary-300 mb-6">
                Over 10,000 individuals and teams use ShareProgress to boost their productivity and achieve their goals faster.
              </p>
              <div className="grid grid-cols-3 gap-6 mb-8">
                <div>
                  <div className="text-3xl font-bold text-primary-600 dark:text-primary-400">94%</div>
                  <p className="text-secondary-600 dark:text-secondary-400">Report improved focus</p>
                </div>
                <div>
                  <div className="text-3xl font-bold text-primary-600 dark:text-primary-400">87%</div>
                  <p className="text-secondary-600 dark:text-secondary-400">Complete more tasks</p>
                </div>
                <div>
                  <div className="text-3xl font-bold text-primary-600 dark:text-primary-400">78%</div>
                  <p className="text-secondary-600 dark:text-secondary-400">Reduce stress levels</p>
                </div>
              </div>
              <a href="#" className="btn-primary inline-flex">Join Them Today</a>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <img 
                  src="https://images.unsplash.com/photo-1573497620053-ea5300f94f21?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80" 
                  alt="Productive professional" 
                  className="rounded-lg shadow-md h-40 w-full object-cover"
                />
                <img 
                  src="https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80" 
                  alt="Team collaboration" 
                  className="rounded-lg shadow-md h-48 w-full object-cover"
                />
              </div>
              <div className="space-y-4 pt-6">
                <img 
                  src="https://images.unsplash.com/photo-1543269865-cbf427effbad?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80" 
                  alt="Productive team" 
                  className="rounded-lg shadow-md h-48 w-full object-cover"
                />
                <img 
                  src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2071&q=80" 
                  alt="Collaborative work" 
                  className="rounded-lg shadow-md h-40 w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;