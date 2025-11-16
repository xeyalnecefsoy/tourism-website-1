import { motion } from "framer-motion";
import { Tour } from "../types";
import TourCard from "./TourCard";
import { fadeInUp, staggerContainer } from "../animations/variants";

// Placeholder data - in a real app, this would come from an API
const featuredTours: Tour[] = [
  {
    id: "1",
    title: "Bali Paradise Adventure",
    description:
      "Experience the beauty of Bali with our expert guides. Visit stunning beaches, ancient temples, and lush rice terraces.",
    price: 899,
    duration: "7 Days",
    image: "/src/assets/images/bali.jpg",
    rating: 4.8,
    location: "Bali, Indonesia",
  },
  {
    id: "2",
    title: "Safari in Serengeti",
    description:
      "Witness the great migration and spot the Big Five in their natural habitat. An unforgettable African adventure.",
    price: 1299,
    duration: "10 Days",
    image: "/src/assets/images/serengeti.jpg",
    rating: 4.9,
    location: "Tanzania",
  },
  {
    id: "3",
    title: "Northern Lights Expedition",
    description:
      "Chase the aurora borealis in Iceland. Includes glacier hikes, hot springs, and Icelandic culture.",
    price: 1499,
    duration: "8 Days",
    image: "/src/assets/images/northern-lights.jpg",
    rating: 4.7,
    location: "Iceland",
  },
];

const FeaturedTours = () => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <motion.div
          variants={fadeInUp}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Featured Tours
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Discover our most popular adventures handpicked for unforgettable
            experiences
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {featuredTours.map((tour) => (
            <TourCard key={tour.id} tour={tour} />
          ))}
        </motion.div>

        <motion.div
          variants={fadeInUp}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-primary text-white px-8 py-3 rounded-full text-lg font-semibold hover:bg-primary/90 transition-colors duration-300"
          >
            View All Tours
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturedTours;
