import React from 'react'
import { createBrowserRouter,RouterProvider } from 'react-router'
import AuthLayouts from '../layouts/AuthLayouts'
import HomeLayout from '../layouts/HomeLayout'
import HomePage from '../Pages/HomePage'
import UserPage from '../Pages/UserPage'
import ProductPage from '../Pages/ProductPage'
import ProtectedRoute from '../Components/ProtectedRoute'



const AppRouter = () => {
    const router = createBrowserRouter([
        {
            path:"/",
            element: <AuthLayouts/>,
            
        }, 
        {
            path:'/home',
            element:<ProtectedRoute/>,
             
            children:[
                 {
                    path:'',
                    element:<HomeLayout/>,
                    children:[
                        {
                            path:'',
                            element:<HomePage/>,
                        },
                        {
                            path:'user',
                            element:<UserPage/>,
                        },
                        {
                            path:'product',
                            element:<ProductPage/>,
                        },
                    ]
                 }
                
            ]
        }
        
    ])

  return <RouterProvider router={router}/>
}

export default AppRouter