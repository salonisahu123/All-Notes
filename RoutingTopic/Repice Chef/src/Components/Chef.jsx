import React from 'react'

const Chef = () => {
  const chefs = [
 {
      name: "Chef Alessandro Rossi",
      cuisine: "Italian Cuisine Expert 🇮🇹",
      img: "https://img.freepik.com/free-photo/chef-enjoying-aroma-served-food-plate_23-2147863774.jpg?semt=ais_incoming&w=740&q=80",
      exp: "15+",
      recipes: "120+",
      rating: "4.9⭐",
      desc: "Known for his creative pasta dishes and exquisite desserts inspired by traditional Italian flavors.",
    },
    {
      name: "Chef Mei Lin",
      cuisine: "Chinese Fusion Specialist 🇨🇳",
      img: "https://img.freepik.com/free-photo/portrait-young-asian-female-chef-uniform_23-2148579729.jpg?semt=ais_incoming&w=740&q=80",
      exp: "10+",
      recipes: "90+",
      rating: "4.8⭐",
      desc: "Master of authentic Chinese flavors blended with modern fusion techniques.",
    },
    {
      name: "Chef Rajiv Kapoor",
      cuisine: "Indian Spices Maestro 🇮🇳",
      img: "https://img.freepik.com/free-photo/chef-uniform-standing-with-folded-arms_23-2148216057.jpg?semt=ais_incoming&w=740&q=80",
      exp: "20+",
      recipes: "200+",
      rating: "5.0⭐",
      desc: "Specializes in North Indian curries and tandoori dishes, balancing bold spices perfectly.",
    },
    {
      name: "Chef Emma Thompson",
      cuisine: "French Pastry Queen 🇫🇷",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQvqlaOXIk4p3b-yOhdm6OIpOCUaABagmPd_TEWpwm59fwV7C9CNmzMzPko_M5Flv97eT4&usqp=CAU",
      exp: "12+",
      recipes: "110+",
      rating: "4.7⭐",
      desc: "Renowned for delicate pastries and mouth-watering croissants crafted to perfection.",
    },
    {
      name: "Chef Deepa Vishwakarma",
      cuisine: "French Pastry Queen IN",
      img: "/public/deepa.jpeg",
      exp: "18+",
      recipes: "140+",
      rating: "6.1⭐",
      desc: "Renowned for delicate pastries and mouth-watering croissants crafted to perfection.",
    },
    {
      name: "Chef Sky Yadav",
      cuisine: "French Pastry King IN",
      img: "/public/sky.jpeg",
      exp: "20+",
      recipes: "110+",
      rating: "2.5⭐",
      desc: "Renowned for delicate pastries and mouth-watering croissants crafted to perfection.",
    },
    {
      name: "Chef Neelo Sahu",
      cuisine: "Chinese Fusion Specialist IN",
      img:"/public/neelo.jpeg",
      exp: "12+",
      recipes: "50+",
      rating: "6.8⭐",
      desc: "Master of authentic Chinese flavors blended with modern fusion techniques.",
    },
]
  return (
    <div className="min-h-[91vh] flex flex-wrap justify-center items-center gap-8 bg-gradient-to-br p-8">
      {chefs.map((chef, index) => (
        <div
          key={index}
          className="bg-white shadow-xl rounded-2xl overflow-hidden w-[300px] transform hover:scale-105 transition duration-300"
        >
          {/* Chef Image */}
          <div className="w-32 h-32 mx-auto mt-6 rounded-full overflow-hidden border-4 border-green-400 shadow-md">
            <img
               src={chef.img}
              alt={chef.name}
              className="w-full h-full object-cover object-top"
            />
          </div>

          {/* Card Content */}
          <div className="p-6 text-center">
            <h2 className="text-xl font-bold text-gray-800">{chef.name}</h2>
            <p className="text-green-500 font-medium mt-1">{chef.cuisine}</p>

            <p className="text-gray-600 text-sm mt-4">{chef.desc}</p>

            {/* Info Section */}
            <div className="flex justify-between items-center text-gray-700 mt-4 text-sm">
              <div>
                <p className="text-lg font-bold">{chef.exp}</p>
                <p>Years</p>
              </div>
              <div>
                <p className="text-lg font-bold">{chef.recipes}</p>
                <p>Recipes</p>
              </div>
              <div>
                <p className="text-lg font-bold">{chef.rating}</p>
                <p>Rating</p>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex justify-center gap-5 mt-4">
              <a href="#" className="text-gray-500 hover:text-green-500 transition">
                <i className="fab fa-instagram text-xl"></i>
              </a>
              <a href="#" className="text-gray-500 hover:text-blue-500 transition">
                <i className="fab fa-facebook text-xl"></i>
              </a>
              <a href="#" className="text-gray-500 hover:text-sky-500 transition">
                <i className="fab fa-twitter text-xl"></i>
              </a>
            </div>

            {/* Button */}
            <button className="mt-6 w-full bg-green-500 text-white py-2 rounded-lg font-semibold hover:bg-green-600 transition">
              View Recipes
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}

export default Chef
