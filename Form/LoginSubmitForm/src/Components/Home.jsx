import React from "react";

const Home = ({ setIsLoggedIn }) => {
  const user = JSON.parse(localStorage.getItem("loggedInUser"));

  const handleLogout = () => {
    localStorage.removeItem("loggedInUser");
    setIsLoggedIn(false); // ✅ wapas login page par bhej do
  };

  return (
    <div className="w-[400px] bg-white p-6 rounded-2xl shadow-md text-center">
      <h1 className="text-2xl font-bold mb-4">Welcome, {user?.email} 🎉</h1>
      <p className="mb-4">You are successfully logged in.</p>
      <button
        onClick={handleLogout}
        className="bg-red-500 text-white px-4 py-2 rounded"
      >
        Logout
      </button>
    </div>
  );
};

export default Home;
