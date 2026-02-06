import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addValue, decrement, increment } from "./features/CounterSlice";
import { adduser } from "./features/UserSlice";

const App = () => {
  const dispatch = useDispatch();

  // Redux States
  const { value } = useSelector((state) => state.count);
  const name = useSelector((state) => state.user.user);

  // Local States
  const [inpValue, setInpValue] = useState(0);
  const [nameValue, setNameValue] = useState("");

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-200 via-white to-pink-100 p-5">
      <div className="w-full max-w-lg bg-white/70 backdrop-blur-md rounded-2xl shadow-lg p-8 flex flex-col gap-6">
        <h1 className="text-3xl font-extrabold text-center text-gray-800">
          🧮 Redux Counter & User App
        </h1>

        {/* Counter Section */}
        <div className="bg-blue-50 rounded-xl p-5 flex flex-col items-center gap-5 shadow-inner">
          <h2 className="text-xl font-semibold text-gray-700">
            Count Value: <span className="text-blue-600 font-bold">{value}</span>
          </h2>

          <div className="flex gap-4">
            <button
              onClick={() => dispatch(increment())}
              className="bg-blue-500 hover:bg-blue-600 transition text-white px-5 py-2 rounded-lg font-semibold shadow-md"
            >
              ➕ Increment
            </button>
            <button
              onClick={() => dispatch(decrement())}
              className="bg-red-400 hover:bg-red-600 transition text-white px-5 py-2 rounded-lg font-semibold shadow-md"
            >
              ➖ Decrement
            </button>
          </div>

          <div className="flex gap-3 w-full justify-center">
            <input
              onChange={(e) => setInpValue(e.target.value)}
              type="number"
              className="w-1/2 border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
              placeholder="Enter number"
            />
            <button
              onClick={() => dispatch(addValue(inpValue))}
              className="bg-green-500 hover:bg-green-600 transition text-white px-5 py-2 rounded-lg font-semibold shadow-md"
            >
              ➕ Add Number
            </button>
          </div>
        </div>

        {/* User Section */}
        <div className="bg-pink-50 rounded-xl p-5 flex flex-col items-center gap-5 shadow-inner">
          <h2 className="text-xl font-semibold text-gray-700">
            👤 User Name:{" "}
            <span className="text-pink-600 font-bold">
              {name || "No user yet"}
            </span>
          </h2>

          <div className="flex gap-3 w-full justify-center">
            <input
              onChange={(e) => setNameValue(e.target.value)}
              type="text"
              className="w-1/2 border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-pink-400"
              placeholder="Enter name"
            />
            <button
              onClick={() => dispatch(adduser(nameValue))}
              className="bg-pink-500 hover:bg-pink-600 transition text-white px-5 py-2 rounded-lg font-semibold shadow-md"
            >
              ➕ Add User
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
