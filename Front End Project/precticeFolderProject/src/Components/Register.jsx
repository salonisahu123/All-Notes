import React from "react";

const Register = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 to-indigo-200">
      <div className="w-full max-w-md p-8 bg-white rounded-2xl shadow-2xl flex flex-col gap-4">
        <h1 className="text-center text-3xl font-bold mb-6 text-gray-800">
          Register
        </h1>

        <form className="space-y-5">
          {/* Fullname */}
          <div>
            <label className="block mb-2 text-sm font-medium text-gray-700">
              Full Name
            </label>
            <input
              type="text"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none placeholder-gray-400"
              placeholder="John Doe"
            />
          </div>

          {/* Username */}
          <div>
            <label className="block mb-2 text-sm font-medium text-gray-700">
              Username
            </label>
            <input
              type="text"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none placeholder-gray-400"
              placeholder="username123"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block mb-2 text-sm font-medium text-gray-700">
              Password
            </label>
            <input
              type="password"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none placeholder-gray-400"
              placeholder="********"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full py-2 mt-4 text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition duration-200 font-semibold shadow-md"
          >
            Register
          </button>
        </form>

        {/* Toggle to Login */}
        <div className="text-center text-sm mt-4">
          <p className="text-gray-600">
            Already have an account?{" "}
            <span className="text-blue-600 font-medium cursor-pointer hover:underline">
              Login here
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
