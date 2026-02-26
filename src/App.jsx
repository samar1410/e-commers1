import React from 'react'
import ShopPage from './Pages/ShopPage'
import ProductDeatails from './Pages/ProductDeatails'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import LoginPage from './Pages/LoginPage'
import RegisterPage from './Pages/Registerpage'
import{Toaster} from "react-hot-toast"
export default function () {
  return (
    <div className='w-full h-dvh overflow-auto'>
      <BrowserRouter>
        <Routes>

          <Route path="/" element={<ShopPage />} />
          <Route path="/productDeatails/:id" element={<ProductDeatails />} />
          <Route path="/LoginPage" element={<LoginPage />} />
          <Route path="/register-page" element={<RegisterPage />} />





        </Routes>
      </BrowserRouter>
          <Toaster position="top-right" reverseOrder={false} />
    </div>
  )
}
