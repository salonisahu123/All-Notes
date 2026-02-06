import React from 'react'
import { Link, NavLink, Outlet } from 'react-router'

const HomeLayout = () => {
  return (
    <div className='h-screen w-screen flex gap-5 '>
        <nav className='w-[20%] border-r border-black p-5 flex flex-col gap-6  '>
            <h1 className='text-3xl font-bold '>logo</h1>
            <div className='flex flex-col gap-4 pl-5'>
                <NavLink to={"/home"}>Home</NavLink>
                <NavLink to={"/home/user"}>Users</NavLink>
                <NavLink to={"/home/product"}>Product</NavLink>

               
            </div>
        </nav>
        <div className='w-[80% p-5 '>
            <Outlet/>
        </div>
    </div>
  )
}

export default HomeLayout