import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router'
import { MyContextProvider } from './Context/MyContext.jsx'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'      // ✅ IMPORTANT!

createRoot(document.getElementById('root')).render(
    <BrowserRouter>
        <MyContextProvider> 
            <App />
            <ToastContainer 
                position="top-right"   // ✅ Correct position (right + top)
                autoClose={2000}       // ✅ 2 seconds then hide
                hideProgressBar={false} newestOnTop={false} closeOnClick pauseOnHover draggable theme="colored"/>  
        </MyContextProvider>
    </BrowserRouter>

)
