import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import LanguageSwitcher from "./LanguageSwitcher";
import { useLanguage } from "../contexts/LanguageContext";

const Navbar: React.FC = () => {
  const { t } = useLanguage();

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="bg-white shadow-lg fixed w-full z-50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="text-2xl font-bold text-primary">
              WanderLuxe
            </Link>
          </div>

          <div className="flex items-center space-x-8">
            <div className="hidden md:flex space-x-8">
              <Link
                to="/"
                className="text-gray-700 hover:text-primary transition-colors"
              >
                {t("nav.home")}
              </Link>
              <Link
                to="/tours"
                className="text-gray-700 hover:text-primary transition-colors"
              >
                {t("nav.tours")}
              </Link>
              <Link
                to="/about"
                className="text-gray-700 hover:text-primary transition-colors"
              >
                {t("nav.about")}
              </Link>
              <Link
                to="/contact"
                className="text-gray-700 hover:text-primary transition-colors"
              >
                {t("nav.contact")}
              </Link>
            </div>

            <div className="flex items-center space-x-4">
              <LanguageSwitcher />
              <Link
                to="/book-now"
                className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary/90 transition-colors"
              >
                {t("nav.bookNow")}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
