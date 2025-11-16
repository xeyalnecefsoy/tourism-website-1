import { useEffect } from "react";
import Hero from "../components/Hero";
import FeaturedTours from "../components/FeaturedTours";
import WhyChooseUs from "../components/WhyChooseUs";
import Testimonials from "../components/Testimonials";

const Home = () => {
  useEffect(() => {
    // Scroll to top when component mounts
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Hero />
      <FeaturedTours />
      <WhyChooseUs />
      <Testimonials />
    </>
  );
};

export default Home;
