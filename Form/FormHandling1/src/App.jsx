import React, { useState } from "react";
import CardComponent from "./CardComponent";

const App = () => {
  
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });
  // Input change handler
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };  


  const [submittedData, setSubmittedData] = useState([]); // ✅ array banaya

  // Submit handler
  const handleSubmit = (e) => {
    e.preventDefault();

    // ✅ naya data old data ke array me  add karo
    setSubmittedData([...submittedData, formData]);

    // ✅ Reset form after submit
    setFormData({
      name: "",
      email: "",
      password: "",
    });
  };

  return (
    <div className="h-screen w-screen flex flex-col items-center justify-start bg-gray-100 p-10 space-y-6 overflow-y-auto">
      {/* Form */}
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-lg rounded-2xl p-6 w-80 space-y-4 border border-gray-200"
      >
        <h1 className="text-2xl font-bold text-gray-800 text-center mb-4">
          Register
        </h1>

        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-600 mb-1">Name</label>
          <input
            onChange={handleChange}
            type="text"
            name="name"
            placeholder="Enter your name"
            value={formData.name}
            required
            className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-600 mb-1">Email</label>
          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={handleChange}
            required
            className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-600 mb-1">
            Password
          </label>
          <input
            type="password"
            name="password"
            placeholder="Enter your password"
            value={formData.password}
            onChange={handleChange}
            required
            className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-blue-500 text-white py-2 rounded-lg font-semibold hover:bg-blue-600 transition-all"
        >
          Submit
        </button>
      </form>

      {/* Multiple Cards show after submit */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {submittedData.map((data, index) => (
          <CardComponent
            key={index}
            name={data.name}
            email={data.email}
            password={data.password}
          />
        ))}
      </div>
    </div>
  );
};

export default App;
