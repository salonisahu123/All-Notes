// Home.jsx
import React, { useContext } from 'react';
import { MyStore } from '../Context/MyContext';
import RecipeCard from './RecipeCard';

const Home = () => {
  const { recipes } = useContext(MyStore);

  return (
    <div className="h-[80vh] w-full flex flex-wrap gap-5 items-center justify-center p-5">
      {recipes && recipes.length > 0 ? (
        recipes.map((elem, i) => <RecipeCard key={i} elem={elem} />)
      ) : (
        <p className="text-gray-500 text-lg font-medium">No recipes found.</p>
      )}
    </div>
  );
};

export default Home;
