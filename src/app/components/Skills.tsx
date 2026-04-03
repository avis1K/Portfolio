import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";
import { Palette, Wrench, Search, Code } from "lucide-react";
import { skills } from "../data/portfolio-data";

export default function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const skillCategories = [
    {
      title: "Design Skills",
      icon: Palette,
      color: "blue",
      skills: skills.design,
    },
    {
      title: "Design Tools",
      icon: Wrench,
      color: "purple",
      skills: skills.tools,
    },
    {
      title: "Research Methods",
      icon: Search,
      color: "pink",
      skills: skills.research,
    },
    {
      title: "Technical Skills",
      icon: Code,
      color: "indigo",
      skills: skills.technical,
    },
  ];

  const colorClasses = {
    blue: {
      bg: "bg-blue-100",
      icon: "text-blue-600",
      border: "border-blue-200",
      hover: "hover:border-blue-600",
    },
    purple: {
      bg: "bg-purple-100",
      icon: "text-purple-600",
      border: "border-purple-200",
      hover: "hover:border-purple-600",
    },
    pink: {
      bg: "bg-pink-100",
      icon: "text-pink-600",
      border: "border-pink-200",
      hover: "hover:border-pink-600",
    },
    indigo: {
      bg: "bg-indigo-100",
      icon: "text-indigo-600",
      border: "border-indigo-200",
      hover: "hover:border-indigo-600",
    },
  };

  return (
    <section id="skills" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-blue-600 font-semibold text-sm uppercase tracking-wider">
            Skills & Expertise
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold mt-4 mb-6">
            Comprehensive Design Skillset
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A versatile toolkit built over 8 years of experience, enabling me to tackle 
            any design challenge across the entire product lifecycle.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {skillCategories.map((category, categoryIndex) => {
            const Icon = category.icon;
            const colors = colorClasses[category.color as keyof typeof colorClasses];

            return (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
                className={`p-6 bg-white rounded-2xl border-2 ${colors.border} ${colors.hover} transition-all hover:shadow-lg`}
              >
                <div className={`w-14 h-14 ${colors.bg} rounded-xl flex items-center justify-center mb-4`}>
                  <Icon className={`w-7 h-7 ${colors.icon}`} />
                </div>
                
                <h3 className="text-xl font-bold mb-4 text-gray-900">
                  {category.title}
                </h3>

                <ul className="space-y-2">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.li
                      key={skill}
                      initial={{ opacity: 0, x: -20 }}
                      animate={isInView ? { opacity: 1, x: 0 } : {}}
                      transition={{ 
                        duration: 0.4, 
                        delay: categoryIndex * 0.1 + skillIndex * 0.05 
                      }}
                      className="text-gray-600 text-sm flex items-center gap-2"
                    >
                      <span className={`w-1.5 h-1.5 rounded-full ${colors.bg}`} />
                      {skill}
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>

        {/* Additional Certifications/Awards */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-16 p-8 bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl"
        >
          <h3 className="text-2xl font-bold mb-6 text-center">
            Education & Experience Highlights
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-3xl mb-2">🎓</div>
              <div className="font-semibold text-gray-900">B.E. Computer Science</div>
              <div className="text-sm text-gray-600">RGPV University, 2017</div>
            </div>
            <div className="text-center">
              <div className="text-3xl mb-2">🏢</div>
              <div className="font-semibold text-gray-900">Fortune 500 Experience</div>
              <div className="text-sm text-gray-600">ITC India & More</div>
            </div>
            <div className="text-center">
              <div className="text-3xl mb-2">📈</div>
              <div className="font-semibold text-gray-900">850K+ Users</div>
              <div className="text-sm text-gray-600">Agriculture Platform</div>
            </div>
            <div className="text-center">
              <div className="text-3xl mb-2">⚡</div>
              <div className="font-semibold text-gray-900">50% Faster Design</div>
              <div className="text-sm text-gray-600">Design System Expert</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}