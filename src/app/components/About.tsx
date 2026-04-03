import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";
import { CheckCircle2 } from "lucide-react";

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const highlights = [
    "5+ years of experience delivering notable UI/UX improvements",
    "Reduced delivery time by 30% and improved engagement by 50% for 100K+ users",
    "Expert in user-centered design for SaaS products and enterprise platforms",
    "Led design for products serving 850K+ active users in Agriculture sector",
    "Proficient in creating scalable design systems and high-fidelity handoffs",
    "Experience with Fortune 500 companies like ITC India and leading startups",
    "Strong track record in A/B testing, user research, and data-driven design",
    "Skilled in cross-functional collaboration with product, dev, and engineering teams"
  ];

  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-blue-600 font-semibold text-sm uppercase tracking-wider">
            About Me
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold mt-4 mb-6">
            Crafting Experiences That Matter
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            I'm Abhishek Kumar, a Senior Product Designer with 5+ years of experience creating 
            user-centered digital experiences that drive measurable business results.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="text-3xl font-bold mb-6">
              Designing for Impact Across Industries
            </h3>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Over the past 5+ years, I've worked with leading companies like Dunhind Technologies, 
              Affine Analytics, ITC India, and CIDC to design products that solve real user problems. 
              My approach combines deep user research, strategic thinking, and beautiful visual design 
              to create experiences that drive measurable business impact.
            </p>
            <p className="text-gray-600 mb-8 leading-relaxed">
              I specialize in SaaS products and enterprise platforms, transforming complex workflows 
              into intuitive experiences. From fintech platforms managing critical financial operations 
              to agriculture apps serving 850K+ farmers, I bring user-centered design principles to 
              every project, consistently delivering 30-50% improvements in key metrics.
            </p>

            <div className="flex gap-4">
              <button
                onClick={() => document.getElementById("work")?.scrollIntoView({ behavior: "smooth" })}
                className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                See My Work
              </button>
              <button
                onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
                className="px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg hover:border-blue-600 hover:text-blue-600 transition-colors"
              >
                Download Resume
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="space-y-4"
          >
            {highlights.map((highlight, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }}
                className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg hover:bg-blue-50 transition-colors"
              >
                <CheckCircle2 className="w-6 h-6 text-blue-600 flex-shrink-0 mt-0.5" />
                <span className="text-gray-700">{highlight}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}