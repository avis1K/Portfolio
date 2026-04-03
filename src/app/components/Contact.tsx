import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";
import { Mail, Linkedin, Github, Twitter, MapPin, Calendar } from "lucide-react";

export default function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const contactMethods = [
    {
      icon: Mail,
      label: "Email",
      value: "abhishek01496@gmail.com",
      link: "mailto:abhishek01496@gmail.com",
      color: "blue",
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      value: "/in/abhishek-kumar",
      link: "https://linkedin.com/in/abhishek-kumar-534019194b",
      color: "blue",
    },
    {
      icon: Github,
      label: "Portfolio",
      value: "View Design Work",
      link: "https://www.uiuxdesigns-portfolio.com",
      color: "gray",
    },
    {
      icon: MapPin,
      label: "Location",
      value: "Bangalore, India",
      link: "#",
      color: "gray",
    },
  ];

  return (
    <section id="contact" className="py-24 bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }} />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-blue-100 font-semibold text-sm uppercase tracking-wider">
            Get In Touch
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold mt-4 mb-6">
            Let's Create Something Amazing Together
          </h2>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto">
            I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision. 
            Whether you're looking to redesign your product or start from scratch, I'd love to help.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-8"
          >
            <div className="bg-white/10 backdrop-blur-sm p-8 rounded-2xl">
              <h3 className="text-2xl font-bold mb-6">Connect With Me</h3>
              
              <div className="space-y-4 mb-8">
                {contactMethods.map((method, index) => {
                  const Icon = method.icon;
                  return (
                    <motion.a
                      key={method.label}
                      href={method.link}
                      initial={{ opacity: 0, x: -20 }}
                      animate={isInView ? { opacity: 1, x: 0 } : {}}
                      transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                      className="flex items-center gap-4 p-4 bg-white/10 rounded-lg hover:bg-white/20 transition-all group"
                    >
                      <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                        <Icon className="w-6 h-6" />
                      </div>
                      <div>
                        <div className="text-sm text-blue-100">{method.label}</div>
                        <div className="font-semibold">{method.value}</div>
                      </div>
                    </motion.a>
                  );
                })}
              </div>

              <div className="pt-6 border-t border-white/20 space-y-3">
                <div className="flex items-center gap-3 text-blue-100">
                  <MapPin className="w-5 h-5" />
                  <span>Bangalore, Karnataka (Open to Remote)</span>
                </div>
                <div className="flex items-center gap-3 text-blue-100">
                  <Calendar className="w-5 h-5" />
                  <span>Available for new opportunities</span>
                </div>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-white/10 backdrop-blur-sm p-4 rounded-xl text-center">
                <div className="text-3xl font-bold">24h</div>
                <div className="text-sm text-blue-100">Response Time</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm p-4 rounded-xl text-center">
                <div className="text-3xl font-bold">100%</div>
                <div className="text-sm text-blue-100">Client Satisfaction</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm p-4 rounded-xl text-center">
                <div className="text-3xl font-bold">5+</div>
                <div className="text-sm text-blue-100">Years Experience</div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="bg-white/10 backdrop-blur-sm p-8 rounded-2xl"
          >
            <h3 className="text-2xl font-bold mb-6">Send Me a Message</h3>
            
            <form className="space-y-6">
              <div>
                <label className="block text-sm font-medium mb-2">Your Name</label>
                <input
                  type="text"
                  placeholder="John Doe"
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg focus:outline-none focus:border-white/50 transition-colors placeholder-blue-200"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Email Address</label>
                <input
                  type="email"
                  placeholder="john@company.com"
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg focus:outline-none focus:border-white/50 transition-colors placeholder-blue-200"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Project Type</label>
                <select className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg focus:outline-none focus:border-white/50 transition-colors text-white">
                  <option className="text-gray-900">Web Application</option>
                  <option className="text-gray-900">Mobile App</option>
                  <option className="text-gray-900">Design System</option>
                  <option className="text-gray-900">UX Audit</option>
                  <option className="text-gray-900">Other</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Message</label>
                <textarea
                  rows={4}
                  placeholder="Tell me about your project..."
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg focus:outline-none focus:border-white/50 transition-colors placeholder-blue-200 resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full px-6 py-4 bg-white text-blue-600 font-semibold rounded-lg hover:bg-blue-50 transition-colors"
              >
                Send Message
              </button>
            </form>
          </motion.div>
        </div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-16 pt-8 border-t border-white/20 text-center text-blue-100"
        >
          <p>© 2026 Abhishek Kumar. All rights reserved. Designed with ❤️ and passion for great UX.</p>
        </motion.div>
      </div>
    </section>
  );
}