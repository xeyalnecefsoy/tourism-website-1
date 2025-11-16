import React, { useState } from "react";
import { motion } from "framer-motion";
import baliImg from "../assets/images/bali.jpg";
import serengetiImg from "../assets/images/serengeti.jpg";
import northernLightsImg from "../assets/images/northern-lights.jpg";
import heroBg from "../assets/images/hero-bg.jpg";
import { useLanguage } from "../contexts/LanguageContext";

interface TourPackage {
  id: number;
  title: string;
  description: string;
  price: number;
  duration: string;
  image: string;
  country: string;
  maxPeople: number;
  rating: number;
  startDate: string;
}

const tourPackages: TourPackage[] = [
  {
    id: 1,
    title: "Bali Paradise",
    description:
      "Experience the magic of Bali with its pristine beaches, ancient temples, and vibrant culture.",
    price: 1299,
    duration: "7 days",
    image: baliImg,
    country: "Indonesia",
    maxPeople: 8,
    rating: 4.8,
    startDate: "2024-06-15",
  },
  {
    id: 2,
    title: "Serengeti Safari",
    description:
      "Witness the great migration and spot the Big Five in Tanzania's most famous national park.",
    price: 2499,
    duration: "8 days",
    image: serengetiImg,
    country: "Tanzania",
    maxPeople: 6,
    rating: 4.9,
    startDate: "2024-07-01",
  },
  {
    id: 3,
    title: "Northern Lights Adventure",
    description:
      "Chase the aurora borealis and explore Iceland's stunning landscapes.",
    price: 1899,
    duration: "5 days",
    image: northernLightsImg,
    country: "Iceland",
    maxPeople: 4,
    rating: 4.7,
    startDate: "2024-09-15",
  },
  {
    id: 4,
    title: "Tropical Paradise",
    description:
      "Discover the beauty of pristine beaches and crystal-clear waters in this tropical getaway.",
    price: 1599,
    duration: "6 days",
    image: heroBg,
    country: "Maldives",
    maxPeople: 10,
    rating: 4.9,
    startDate: "2024-08-01",
  },
];

interface Filters {
  country: string;
  priceRange: [number, number];
  people: number;
  startDate: string;
  rating: number;
}

const Tours: React.FC = () => {
  const { t } = useLanguage();
  const [searchTerm, setSearchTerm] = useState("");
  const [filters, setFilters] = useState<Filters>({
    country: "",
    priceRange: [0, 5000],
    people: 0,
    startDate: "",
    rating: 0,
  });

  const handleFilterChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFilters((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handlePriceRangeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFilters((prev) => ({
      ...prev,
      priceRange:
        name === "minPrice"
          ? [Number(value), prev.priceRange[1]]
          : [prev.priceRange[0], Number(value)],
    }));
  };

  const filteredTours = tourPackages.filter((tour) => {
    const matchesSearch =
      tour.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tour.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCountry = !filters.country || tour.country === filters.country;
    const matchesPrice =
      tour.price >= filters.priceRange[0] &&
      tour.price <= filters.priceRange[1];
    const matchesPeople = !filters.people || tour.maxPeople >= filters.people;
    const matchesDate =
      !filters.startDate || tour.startDate >= filters.startDate;
    const matchesRating = !filters.rating || tour.rating >= filters.rating;

    return (
      matchesSearch &&
      matchesCountry &&
      matchesPrice &&
      matchesPeople &&
      matchesDate &&
      matchesRating
    );
  });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="relative h-96">
        <div className="absolute inset-0">
          <img
            src={heroBg}
            alt="Tours Hero"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/50" />
        </div>
        <div className="relative h-full flex items-center justify-center">
          <div className="text-center text-white">
            <h1 className="text-4xl font-bold sm:text-5xl md:text-6xl">
              {t("tours.title")}
            </h1>
            <p className="mt-3 max-w-2xl mx-auto text-xl">
              {t("tours.subtitle")}
            </p>
          </div>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-white rounded-2xl shadow-xl p-8 mb-8 border border-gray-100"
        >
          <div className="flex flex-col md:flex-row items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-4 md:mb-0">
              {t("tours.search.title")}
            </h2>
            <div className="relative w-full md:w-96">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg
                  className="h-5 w-5 text-gray-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
              </div>
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder={t("tours.search.placeholder")}
                className="w-full pl-10 pr-4 py-2 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 transition duration-300"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">
                {t("tours.search.country")}
              </label>
              <div className="relative">
                <select
                  name="country"
                  value={filters.country}
                  onChange={handleFilterChange}
                  className="w-full pl-3 pr-10 py-2 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 transition duration-300 appearance-none bg-white"
                >
                  <option value="">{t("tours.search.allCountries")}</option>
                  {Array.from(
                    new Set(tourPackages.map((tour) => tour.country))
                  ).map((country) => (
                    <option key={country} value={country}>
                      {country}
                    </option>
                  ))}
                </select>
                <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                  <svg
                    className="h-5 w-5 text-gray-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">
                {t("tours.search.priceRange")}
              </label>
              <div className="flex items-center space-x-4">
                <div className="relative flex-1">
                  <input
                    type="number"
                    name="minPrice"
                    value={filters.priceRange[0]}
                    onChange={handlePriceRangeChange}
                    placeholder={t("tours.search.min")}
                    className="w-full pl-3 pr-4 py-2 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 transition duration-300"
                  />
                </div>
                <span className="text-gray-400">-</span>
                <div className="relative flex-1">
                  <input
                    type="number"
                    name="maxPrice"
                    value={filters.priceRange[1]}
                    onChange={handlePriceRangeChange}
                    placeholder={t("tours.search.max")}
                    className="w-full pl-3 pr-4 py-2 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 transition duration-300"
                  />
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">
                {t("tours.search.people")}
              </label>
              <div className="relative">
                <input
                  type="number"
                  name="people"
                  value={filters.people}
                  onChange={handleFilterChange}
                  min="0"
                  placeholder={t("tours.search.people")}
                  className="w-full pl-3 pr-4 py-2 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 transition duration-300"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">
                {t("tours.search.startDate")}
              </label>
              <div className="relative">
                <input
                  type="date"
                  name="startDate"
                  value={filters.startDate}
                  onChange={handleFilterChange}
                  className="w-full pl-3 pr-4 py-2 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 transition duration-300"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">
                {t("tours.search.rating")}
              </label>
              <div className="relative">
                <select
                  name="rating"
                  value={filters.rating}
                  onChange={handleFilterChange}
                  className="w-full pl-3 pr-10 py-2 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 transition duration-300 appearance-none bg-white"
                >
                  <option value="0">{t("tours.search.anyRating")}</option>
                  <option value="4">4+ {t("common.stars")}</option>
                  <option value="4.5">4.5+ {t("common.stars")}</option>
                  <option value="4.8">4.8+ {t("common.stars")}</option>
                </select>
                <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                  <svg
                    className="h-5 w-5 text-gray-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </div>
              </div>
            </div>

            <div className="flex items-end">
              <button
                onClick={() => {
                  setSearchTerm("");
                  setFilters({
                    country: "",
                    priceRange: [0, 5000],
                    people: 0,
                    startDate: "",
                    rating: 0,
                  });
                }}
                className="w-full py-2 px-4 rounded-xl bg-gray-100 text-gray-700 hover:bg-gray-200 transition duration-300"
              >
                {t("tours.search.clearFilters")}
              </button>
            </div>
          </div>
        </motion.div>

        {/* Tour Cards */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {filteredTours.map((tour) => (
            <motion.div
              key={tour.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="group relative bg-white rounded-lg shadow-lg overflow-hidden transform transition duration-300 hover:scale-105"
            >
              <div className="relative h-60 w-full overflow-hidden">
                <img
                  src={tour.image}
                  alt={tour.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute top-4 right-4 bg-primary text-white px-3 py-1 rounded-full">
                  {tour.rating} {t("common.stars")}
                </div>
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start">
                  <h3 className="text-2xl font-semibold text-gray-900">
                    {tour.title}
                  </h3>
                  <span className="text-primary font-medium">
                    {tour.country}
                  </span>
                </div>
                <p className="mt-2 text-gray-500">{tour.description}</p>
                <div className="mt-4 space-y-2">
                  <div className="flex justify-between text-sm text-gray-500">
                    <span>
                      {t("tours.tourCard.duration")}: {tour.duration}
                    </span>
                    <span>
                      {t("tours.tourCard.maxPeople")}: {tour.maxPeople}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <div>
                      <span className="text-2xl font-bold text-primary">
                        ${tour.price}
                      </span>
                      <span className="text-gray-500 ml-2">
                        {t("common.perPerson")}
                      </span>
                    </div>
                    <span className="text-sm text-gray-500">
                      {t("tours.tourCard.starts")}:{" "}
                      {new Date(tour.startDate).toLocaleDateString()}
                    </span>
                  </div>
                </div>
                <button className="mt-4 w-full bg-primary text-white py-2 px-4 rounded-md hover:bg-primary/90 transition duration-300">
                  {t("tours.tourCard.bookNow")}
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {filteredTours.length === 0 && (
          <div className="text-center py-12">
            <h3 className="text-xl font-semibold text-gray-900">
              {t("tours.noResults.title")}
            </h3>
            <p className="mt-2 text-gray-500">{t("tours.noResults.message")}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Tours;
