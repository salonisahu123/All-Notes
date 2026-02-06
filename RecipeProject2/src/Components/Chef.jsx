import React, { useContext } from "react";
import { MyStore } from "../Context/MyContext";
import { useNavigate } from "react-router-dom";
import ChefCard from "../Components/ChefCard";

const Chef = () => {
  const { chefdata } = useContext(MyStore);
  const navigate = useNavigate();

  return (
    <div className="h-[92vh] overflow-y-hidden scrollbar-hide p-8">
      {/* 🔹 Add Chef Button */}
      <div className="mb-6">
        <button
          onClick={() => navigate("/ChefForm")}
          className="bg-cyan-300 px-5 py-3 font-bold rounded hover:bg-cyan-400 transition cursor-pointer"
        >
          Add Chef
        </button>
      </div>

      {/* 🔹 Section Title
      <h1 className="text-3xl font-bold text-center text-cyan-600 mb-8">
        👨‍🍳 Our Chefs
      </h1> */}

      {/* 🔹 Equal width cards, no wrap (horizontal scroll) */}
      <div className="h-[80vh] w-full flex flex-wrap gap-5 items-center justify-center p-5">
        {chefdata && chefdata.length > 0 ? (
          chefdata.map((el, i) => (
            <div key={i} className="flex-shrink-0">
              <ChefCard el={el} />
            </div>
          ))
        ) : (
          <p className="text-gray-500 text-lg font-medium text-center w-full">
            No chefs found. Please add some using the form.
          </p>
        )}
      </div>
    </div>
  );
};

export default Chef;
