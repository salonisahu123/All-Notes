import React from 'react'

const Card = ({elem}) => {
  return (
    <div className="w-[300px] bg-white rounded-2xl shadow-2xl p-5">
      {/* Heading */}
      <h1 className="text-xl font-semibold text-gray-800 text-center">User Card</h1>

      {/* User Info */}
      <div className="space-y-2 text-gray-700">
        <p>
          <span className="font-medium">Name: {elem.name}</span> 
        </p>
        <p>
          <span className="font-medium">Email: {elem.email}</span> 
        </p>
        <p>
          <span className="font-medium">Password: {elem.password}</span>
        </p>
      </div>

    </div>
  )
}

export default Card
