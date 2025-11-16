import React from "react";
import avatar1 from "../assets/images/avatar1.jpg";
import avatar2 from "../assets/images/avatar2.jpg";
import avatar3 from "../assets/images/avatar3.jpg";

interface TeamMember {
  id: number;
  name: string;
  role: string;
  image: string;
  bio: string;
}

const teamMembers: TeamMember[] = [
  {
    id: 1,
    name: "Sarah Johnson",
    role: "Founder & CEO",
    image: avatar1,
    bio: "With over 15 years of experience in luxury travel, Sarah founded our company with a vision to create unforgettable journeys.",
  },
  {
    id: 2,
    name: "Michael Chen",
    role: "Head of Operations",
    image: avatar2,
    bio: "Michael ensures that every tour runs smoothly, handling logistics and maintaining our high standards of service.",
  },
  {
    id: 3,
    name: "Emma Williams",
    role: "Travel Curator",
    image: avatar3,
    bio: "Emma specializes in crafting unique itineraries that blend adventure, culture, and luxury into perfect travel experiences.",
  },
];

const About: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-primary text-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl font-bold sm:text-5xl md:text-6xl">
            About Us
          </h1>
          <p className="mt-3 max-w-2xl mx-auto text-xl">
            Creating unforgettable travel experiences since 2010
          </p>
        </div>
      </div>

      {/* Mission Section */}
      <div className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-gray-900">Our Mission</h2>
            <p className="mt-4 text-xl text-gray-500 max-w-3xl mx-auto">
              We believe that travel has the power to transform lives. Our
              mission is to create extraordinary journeys that inspire, educate,
              and connect people with the world's most remarkable places and
              cultures.
            </p>
          </div>

          {/* Values */}
          <div className="mt-16 grid gap-8 md:grid-cols-3">
            {[
              {
                title: "Sustainability",
                description:
                  "We are committed to responsible tourism and minimizing our environmental impact.",
              },
              {
                title: "Excellence",
                description:
                  "We maintain the highest standards in service, safety, and travel experiences.",
              },
              {
                title: "Innovation",
                description:
                  "We constantly seek new ways to enhance and personalize your travel experience.",
              },
            ].map((value, index) => (
              <div key={index} className="text-center">
                <h3 className="text-xl font-semibold text-gray-900">
                  {value.title}
                </h3>
                <p className="mt-2 text-gray-500">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Team Section */}
      <div className="bg-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-gray-900">Meet Our Team</h2>
            <p className="mt-4 text-xl text-gray-500">
              The passionate individuals behind your extraordinary journeys
            </p>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {teamMembers.map((member) => (
              <div
                key={member.id}
                className="bg-gray-50 rounded-lg p-8 text-center transform transition duration-300 hover:scale-105"
              >
                <div className="mx-auto h-32 w-32 rounded-full overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="h-full w-full object-cover"
                  />
                </div>
                <h3 className="mt-6 text-xl font-semibold text-gray-900">
                  {member.name}
                </h3>
                <p className="text-primary font-medium">{member.role}</p>
                <p className="mt-3 text-gray-500">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
