import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";
import { Users, Lightbulb, Pencil, Rocket, BarChart } from "lucide-react";

export default function Process() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const steps = [
    {
      icon: Users,
      title: "Research & Discovery",
      description: "Deep dive into user needs, business goals, and market landscape through interviews, surveys, and competitive analysis.",
      color: "blue",
    },
    {
      icon: Lightbulb,
      title: "Define & Ideate",
      description: "Synthesize insights to define problems clearly, create user personas, journey maps, and brainstorm innovative solutions.",
      color: "purple",
    },
    {
      icon: Pencil,
      title: "Design & Prototype",
      description: "Transform ideas into tangible designs through wireframes, high-fidelity mockups, and interactive prototypes.",
      color: "pink",
    },
    {
      icon: Rocket,
      title: "Test & Iterate",
      description: "Validate designs with real users through usability testing, gather feedback, and refine based on insights.",
      color: "indigo",
    },
    {
      icon: BarChart,
      title: "Launch & Measure",
      description: "Collaborate with development teams for pixel-perfect implementation and track metrics to measure success.",
      color: "green",
    },
  ];

  const colorClasses = {
    blue: "from-blue-500 to-blue-600",
    purple: "from-purple-500 to-purple-600",
    pink: "from-pink-500 to-pink-600",
    indigo: "from-indigo-500 to-indigo-600",
    green: "from-green-500 to-green-600",
  };

  return (
    <section id="process" className="py-24 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-blue-600 font-semibold text-sm uppercase tracking-wider">
            Design Process
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold mt-4 mb-6">
            How I Approach Every Project
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A proven, user-centered design process that consistently delivers results. 
            Iterative, collaborative, and always focused on solving real problems.
          </p>
        </motion.div>

        {/* Desktop Timeline View */}
        <div className="hidden lg:block relative">
          {/* Connection Line */}
          <div className="absolute top-24 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-green-500 opacity-20" />

          <div className="grid grid-cols-5 gap-8">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const gradientClass = colorClasses[step.color as keyof typeof colorClasses];

              return (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, y: 50 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: index * 0.15 }}
                  className="relative"
                >
                  {/* Step Number Circle */}
                  <div className="relative z-10 mb-8">
                    <div className={`w-20 h-20 mx-auto bg-gradient-to-br ${gradientClass} rounded-full flex items-center justify-center shadow-lg`}>
                      <Icon className="w-10 h-10 text-white" />
                    </div>
                    <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-8 h-8 bg-white rounded-full flex items-center justify-center border-4 border-gray-100 font-bold text-gray-700">
                      {index + 1}
                    </div>
                  </div>

                  <div className="text-center">
                    <h3 className="text-xl font-bold mb-3 text-gray-900">
                      {step.title}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Mobile/Tablet Vertical View */}
        <div className="lg:hidden space-y-8">
          {steps.map((step, index) => {
            const Icon = step.icon;
            const gradientClass = colorClasses[step.color as keyof typeof colorClasses];

            return (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, x: -50 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="flex gap-6"
              >
                <div className="flex-shrink-0">
                  <div className={`w-16 h-16 bg-gradient-to-br ${gradientClass} rounded-full flex items-center justify-center shadow-lg`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center border-4 border-gray-100 font-bold text-gray-700 -mt-3 ml-4">
                    {index + 1}
                  </div>
                </div>
                <div className="flex-1 pt-2">
                  <h3 className="text-xl font-bold mb-2 text-gray-900">
                    {step.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Methodology Note */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-16 text-center p-8 bg-blue-50 rounded-2xl"
        >
          <p className="text-lg text-gray-700 max-w-3xl mx-auto">
            <span className="font-bold text-blue-600">Design is iterative.</span> While these steps 
            provide structure, I constantly cycle back based on findings and feedback. The goal is 
            always to create solutions that are desirable, feasible, and viable.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
