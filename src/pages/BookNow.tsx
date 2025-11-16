import React, { useState } from "react";

interface BookingForm {
  // Personal Information
  firstName: string;
  lastName: string;
  email: string;
  phone: string;

  // Trip Details
  destination: string;
  startDate: string;
  duration: string;
  travelers: string;

  // Preferences
  accommodation: string;
  activities: string[];
  specialRequirements: string;
}

const initialFormData: BookingForm = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  destination: "",
  startDate: "",
  duration: "",
  travelers: "",
  accommodation: "hotel",
  activities: [],
  specialRequirements: "",
};

const BookNow: React.FC = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<BookingForm>(initialFormData);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleActivityChange = (activity: string) => {
    setFormData((prev) => ({
      ...prev,
      activities: prev.activities.includes(activity)
        ? prev.activities.filter((a) => a !== activity)
        : [...prev.activities, activity],
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 3) {
      setStep((prev) => prev + 1);
    } else {
      // Handle final form submission
      console.log("Booking submitted:", formData);
      // Reset form
      setFormData(initialFormData);
      setStep(1);
    }
  };

  const goBack = () => {
    setStep((prev) => prev - 1);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-primary text-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl font-bold sm:text-5xl md:text-6xl">
            Book Your Adventure
          </h1>
          <p className="mt-3 max-w-2xl mx-auto text-xl">
            Start planning your unforgettable journey today
          </p>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="max-w-4xl mx-auto pt-8 px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between mb-8">
          {["Personal Info", "Trip Details", "Preferences"].map(
            (label, index) => (
              <div key={index} className="flex flex-col items-center">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    step > index + 1
                      ? "bg-green-500"
                      : step === index + 1
                      ? "bg-primary"
                      : "bg-gray-300"
                  } text-white`}
                >
                  {step > index + 1 ? "✓" : index + 1}
                </div>
                <span className="mt-2 text-sm text-gray-600">{label}</span>
              </div>
            )
          )}
        </div>

        {/* Form */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <form onSubmit={handleSubmit}>
            {/* Step 1: Personal Information */}
            {step === 1 && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                  Personal Information
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="firstName"
                      className="block text-sm font-medium text-gray-700"
                    >
                      First Name
                    </label>
                    <input
                      type="text"
                      id="firstName"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleChange}
                      required
                      className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="lastName"
                      className="block text-sm font-medium text-gray-700"
                    >
                      Last Name
                    </label>
                    <input
                      type="text"
                      id="lastName"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleChange}
                      required
                      className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-medium text-gray-700"
                    >
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-sm font-medium text-gray-700"
                    >
                      Phone
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Step 2: Trip Details */}
            {step === 2 && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                  Trip Details
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="destination"
                      className="block text-sm font-medium text-gray-700"
                    >
                      Destination
                    </label>
                    <select
                      id="destination"
                      name="destination"
                      value={formData.destination}
                      onChange={handleChange}
                      required
                      className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary"
                    >
                      <option value="">Select a destination</option>
                      <option value="bali">Bali Paradise</option>
                      <option value="serengeti">Serengeti Safari</option>
                      <option value="northern-lights">
                        Northern Lights Adventure
                      </option>
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="startDate"
                      className="block text-sm font-medium text-gray-700"
                    >
                      Start Date
                    </label>
                    <input
                      type="date"
                      id="startDate"
                      name="startDate"
                      value={formData.startDate}
                      onChange={handleChange}
                      required
                      className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="duration"
                      className="block text-sm font-medium text-gray-700"
                    >
                      Duration
                    </label>
                    <select
                      id="duration"
                      name="duration"
                      value={formData.duration}
                      onChange={handleChange}
                      required
                      className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary"
                    >
                      <option value="">Select duration</option>
                      <option value="5">5 days</option>
                      <option value="7">7 days</option>
                      <option value="10">10 days</option>
                      <option value="14">14 days</option>
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="travelers"
                      className="block text-sm font-medium text-gray-700"
                    >
                      Number of Travelers
                    </label>
                    <input
                      type="number"
                      id="travelers"
                      name="travelers"
                      min="1"
                      value={formData.travelers}
                      onChange={handleChange}
                      required
                      className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: Preferences */}
            {step === 3 && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                  Travel Preferences
                </h2>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">
                    Accommodation Type
                  </label>
                  <div className="space-y-2">
                    {["hotel", "resort", "villa", "eco-lodge"].map((type) => (
                      <div key={type} className="flex items-center">
                        <input
                          type="radio"
                          id={type}
                          name="accommodation"
                          value={type}
                          checked={formData.accommodation === type}
                          onChange={handleChange}
                          className="focus:ring-primary h-4 w-4 text-primary border-gray-300"
                        />
                        <label
                          htmlFor={type}
                          className="ml-3 text-gray-700 capitalize"
                        >
                          {type.replace("-", " ")}
                        </label>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">
                    Preferred Activities
                  </label>
                  <div className="space-y-2">
                    {[
                      "hiking",
                      "snorkeling",
                      "cultural-tours",
                      "wildlife-safari",
                      "cooking-classes",
                    ].map((activity) => (
                      <div key={activity} className="flex items-center">
                        <input
                          type="checkbox"
                          id={activity}
                          checked={formData.activities.includes(activity)}
                          onChange={() => handleActivityChange(activity)}
                          className="focus:ring-primary h-4 w-4 text-primary border-gray-300 rounded"
                        />
                        <label
                          htmlFor={activity}
                          className="ml-3 text-gray-700 capitalize"
                        >
                          {activity.replace("-", " ")}
                        </label>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="specialRequirements"
                    className="block text-sm font-medium text-gray-700"
                  >
                    Special Requirements
                  </label>
                  <textarea
                    id="specialRequirements"
                    name="specialRequirements"
                    rows={4}
                    value={formData.specialRequirements}
                    onChange={handleChange}
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary"
                    placeholder="Any dietary restrictions, accessibility needs, or special requests..."
                  />
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="mt-8 flex justify-between">
              {step > 1 && (
                <button
                  type="button"
                  onClick={goBack}
                  className="bg-gray-200 text-gray-700 py-2 px-4 rounded-md hover:bg-gray-300 transition duration-300"
                >
                  Back
                </button>
              )}
              <button
                type="submit"
                className="ml-auto bg-primary text-white py-2 px-4 rounded-md hover:bg-primary/90 transition duration-300"
              >
                {step === 3 ? "Submit Booking" : "Next Step"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default BookNow;
