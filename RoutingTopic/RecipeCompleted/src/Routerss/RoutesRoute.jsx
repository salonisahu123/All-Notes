import { Route, Routes } from "react-router-dom";
import Home from "../Components/Home";
import Chef from "../Components/Chef";
import AddRecipe from "../Components/AddRecipe";
import RecipeDetails from "../Components/RecipeDetails";
import { useState, useEffect } from "react";
import ChefForm from "../Components/ChefForm";

const RoutesRoute = () => {
  const [formDetail, setFormDetail] = useState(() => {
    const savedData = localStorage.getItem("recipes");
    return savedData ? JSON.parse(savedData) : [];
  });
  useEffect(() => {
    localStorage.setItem("recipes", JSON.stringify(formDetail));
  }, [formDetail]);


      const [chefCardData, setChefCardData] = useState(() => {
    const savedData = localStorage.getItem("chef");
    return savedData ? JSON.parse(savedData) : [];
  });
    useEffect(() => {
    localStorage.setItem("chef", JSON.stringify(chefCardData));
  }, [chefCardData]);


  return (
    <Routes>
      <Route path="/" element={<Home formDetail={formDetail} />} />
      <Route path="/AddRecipe" element={<AddRecipe setFormDetail={setFormDetail} />} />
      <Route path="/Chef" element={<Chef chefCardData={chefCardData}/>} />
      <Route path="/ChefForm" element={<ChefForm setChefCardData={setChefCardData}/>} />
      <Route path="/RecipeDetails/:name" element={<RecipeDetails formDetail={formDetail} />} />
    </Routes>
  );
};

export default RoutesRoute;
