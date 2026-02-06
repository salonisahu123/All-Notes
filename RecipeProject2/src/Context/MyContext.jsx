import React, { createContext, useState } from "react";
export const MyStore = createContext();

export const MyContextProvider = ({ children }) => {
  
  const [recipes, setRecipes] = useState(()=> 
    JSON.parse(localStorage.getItem("recipes")) || [] );

  const [chefdata, setChefData] = useState(()=> 
    JSON.parse(localStorage.getItem("chefdata")) 
    ||[]); // ✅ Initialize as array

  return (
    <MyStore.Provider value={{recipes, setRecipes, chefdata, setChefData }}>
      {children}
    </MyStore.Provider>
  );
};
