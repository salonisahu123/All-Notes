import React from "react";
import RecipeCard from "./RecipeCard";

const Home = ({ formDetail }) => {
  return (
    <div className="h-[80vh]  m-5 flex flex-wrap gap-5 items-center justify-center">
      {formDetail && formDetail.length > 0 ? (
        formDetail.map((recipe, i) => <RecipeCard key={i} recipe={recipe} />)
      ) : (
        <h1 className=" text-2xl font-semibold text-gray-500">
          No recipes added 🍳
        </h1>
      )}
    </div>
  );
};

export default Home;
