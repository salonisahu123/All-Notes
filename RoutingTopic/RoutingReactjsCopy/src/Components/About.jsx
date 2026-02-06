import React from "react";

const About = () => {
  const info = [
    {
      title: "Our Mission",
      description: "We aim to provide high quality products with excellent service.",
      icon: "🎯",
    },
    {
      title: "Our Vision",
      description: "To be the most trusted online platform for shopping and learning.",
      icon: "🌟",
    },
    {
      title: "Our Team",
      description: "A team of passionate developers and designers creating amazing experiences.",
      icon: "👩‍💻",
    },
  ];

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-3xl font-bold text-center mb-8">About Us</h1>
      <div className="grid md:grid-cols-3 gap-6">
        {info.map((item, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-2xl transition-shadow duration-300 flex flex-col items-center text-center"
          >
            <div className="text-5xl mb-4">{item.icon}</div>
            <h2 className="text-xl font-semibold mb-2">{item.title}</h2>
            <p className="text-gray-600">{item.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default About;
