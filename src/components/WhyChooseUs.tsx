import { motion } from "framer-motion";
import { Feature } from "../types";
import { fadeInUp, staggerContainer } from "../animations/variants";

const features: Feature[] = [
  {
    id: "1",
    title: "Expert Guides",
    description:
      "Our experienced guides are passionate about sharing their knowledge and ensuring you have the best experience possible.",
    icon: "👨‍🏫",
  },
  {
    id: "2",
    title: "Best Value",
    description:
      "We offer competitive prices without compromising on quality. Our packages include all essential services and experiences.",
    icon: "💰",
  },
  {
    id: "3",
    title: "Sustainable Travel",
    description:
      "We are committed to responsible tourism, supporting local communities and minimizing our environmental impact.",
    icon: "🌱",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          variants={fadeInUp}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Why Travel With Us
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            We go above and beyond to make your travel experience unforgettable
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {features.map((feature) => (
            <motion.div
              key={feature.id}
              variants={fadeInUp}
              className="bg-gray-50 p-8 rounded-xl text-center hover:shadow-lg transition-shadow duration-300"
            >
              <div className="text-5xl mb-6">{feature.icon}</div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                {feature.title}
              </h3>
              <p className="text-gray-600">{feature.description}</p>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          variants={fadeInUp}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <div className="bg-primary/5 p-8 rounded-xl max-w-3xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Ready to Start Your Adventure?
            </h3>
            <p className="text-gray-600 mb-6">
              Join thousands of satisfied travelers who have experienced the
              world with us
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-primary text-white px-8 py-3 rounded-full text-lg font-semibold hover:bg-primary/90 transition-colors duration-300"
            >
              Get Started
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
