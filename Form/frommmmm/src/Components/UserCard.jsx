import React from 'react'

const UserCard = ({data}) => {
  return (
    <div className="bg-white rounded-xl w-[290px] p-5 shadow-md">
      <h1 className="font-bold text-lg">Name : {data.name}</h1>
      <h1>Email : {data.email}</h1>
      <h1>Password : {data.password} </h1>
    </div>
  )
}

export default UserCard
