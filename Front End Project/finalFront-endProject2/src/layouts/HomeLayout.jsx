import React from 'react'
import { useDispatch } from 'react-redux'
import { Link, NavLink, Outlet } from 'react-router'
import { removeUsers } from '../feature/AuthSlice'

const HomeLayout = () => {
 const dispatch =  useDispatch()

  const handaleLogout = ()=>{
    dispatch(removeUsers())
    alert("User Logout")
  }

  return (
    <div className='h-screen w-screen flex gap-5 '>
        <nav className='w-[20%] border-r border-black p-5 flex flex-col gap-6  '>
            <h1 className='text-3xl font-bold '>logo</h1>
            <div className='flex flex-col gap-4 pl-5'>
                <NavLink to={"/home"}>Home</NavLink>
                <NavLink to={"/home/user"}>Users</NavLink>
                <NavLink to={"/home/product"}>Product</NavLink>

               <button onClick={handaleLogout} className="text-red-500 bg-gray-100 px-5 py-2 font-bold ">Logout</button>
            </div>

        </nav>
        <div className='w-[80% p-5 '>
            <Outlet/>
        </div>
    </div>
  )
}

export default HomeLayout