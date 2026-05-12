/* eslint-disable no-unused-vars */
import React, { useContext } from 'react'
import Products from './Pages/Products'
import ProductDetails from "./Pages/ProductDetails"
import Cart from "./Pages/Cart"
import {Routes,Route, useLocation} from "react-router-dom"
import Home from './Pages/Home'
import Navbar from './Components/Navbar'

import Auth from './models/Auth'
import ProductCategory from './Pages/ProductCategory'
import Footer from './Components/Footer'
import { Toaster } from 'react-hot-toast'
import AddAddress from './Pages/AddAddress'
import SellerLayout from './Pages/Seller/SellerLayout'
import SellerLogin from './Pages/Seller/SellerLogin'
import AddProduct from './Pages/Seller/AddProduct'
import ProductList from "./Pages/Seller/ProductList"
import Orders from "./Pages/Seller/Orders"
import { AppContext } from './Context/AppContext'
import Myorder from './Pages/Myorder'
const App = () => {
  const {isSeller,ShowUserLogin}=useContext(AppContext)
  const isSellerPath=useLocation().pathname.includes("seller");

  return (
   <div className='text-default min-h-screen'>
{isSellerPath?null:<Navbar/>}

{ShowUserLogin?<Auth/>:null}
<Toaster/>
   
    <div className='px-6 md:px-16 lg:px-24 xl:px-32'>

        <Routes>
           <Route path='/' element={<Home/>}/>
            <Route path='/products' element={<Products/>}/>
             <Route path='/product/:category/:id' element={<ProductDetails/>}/>
               <Route path='/product/:category' element={<ProductCategory/>}/>
              <Route path='/cart' element={<Cart/>}/>
             
               <Route path='/add-address' element={<AddAddress/>}></Route>
                   <Route path="/my-orders" element={<Myorder />} />
               <Route
            path="/seller"
            element={isSeller ? <SellerLayout /> : <SellerLogin />}
          >
            <Route index element={isSeller ? <AddProduct /> : null} />
            <Route
              path="product-list"
              element={isSeller ? <ProductList /> : null}
            />
            <Route path="orders" element={isSeller ? <Orders /> : null} />
          </Route>

       </Routes>
    </div>
    {isSellerPath?null:<Footer/>}
   </div>
  
  )
}

export default App