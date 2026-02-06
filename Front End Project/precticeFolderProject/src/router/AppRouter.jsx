import React from 'react'
import {createBrowserRouter, RouterProvider} from "react-router";
import App from '../App';
import AuthLayout from '../Layouts/AuthLayout';

const AppRouter = () => {

  const router = createBrowserRouter ([
    {
      path : '/',
      element: <AuthLayout/>
    }
  ])


  return <RouterProvider router={router}/>

   
}

export default AppRouter
