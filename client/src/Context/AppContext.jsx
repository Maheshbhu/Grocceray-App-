/* eslint-disable react-hooks/set-state-in-effect */
/* eslint-disable no-unused-vars */
/* eslint-disable react-refresh/only-export-components */
import React, { createContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { dummyProducts } from "../assets/assets";
import toast from  "react-hot-toast"
import axios from "axios";
export const AppContext = createContext(null);
axios.defaults.withCredentials=true;
axios.defaults.baseURL=import.meta.env.VITE_BACKEMD_URL

const AppContextProvider = ({ children }) => {
    const navigate=useNavigate()
    const[user,setUser]=useState(null);
    const[isSeller,setIsSeller]=useState(false);
    const[ShowUserLogin,setShowUserLogin]=useState(false);
const [products, setProducts] = useState([]);
const [cartItems, setCartItems] = useState([]);
const[searchQuery,setSearchQuery]=useState({})

// fetch all products data
const fetchProductsData = () => {
  setProducts(dummyProducts);
};

const addToCart=(itemId)=>{
  let cartData=structuredClone(cartItems)
  if(cartData[itemId]){
    cartData[itemId]+=1
  }
  else{
    cartData[itemId]=1
  }
  setCartItems(cartData)
  toast.success("Added to cart")
}

  const updateCartItem = (itemId, quantity) => {
    let cartData = structuredClone(cartItems);
    cartData[itemId] = quantity;
    setCartItems(cartData);
    toast.success(`cart updated`);
  };

const cartCount=()=>{
  console.log("cart")
  let totalCount=0;
  for(const item in cartItems){
    totalCount+=cartItems[item]
  }
  return totalCount
}
  const totalCartAmount = () => {
    let totalAmount = 0;
    for (const items in cartItems) {
      let itemInfo = products.find((product) => product._id === items);
     
      if (cartItems[items] > 0) {
        totalAmount += cartItems[items] * itemInfo.offerPrice;
      }
    }
    return Math.floor(totalAmount * 100) / 100;
  };

const removeFromCart=(itemId)=>{
  let cartData=structuredClone(cartItems);
  if(cartData[itemId]){
    cartData[itemId]-=1;
    console.log(cartData[itemId]);
    if(cartData[itemId]===0){
      delete cartData[itemId]
    }
  }
  toast.success("Removed from the cart")
  setCartItems(cartData)
}

useEffect(() => {
  fetchProductsData();
}, []);

  const value = {navigate,
    user,setUser,
    isSeller,setIsSeller,
    ShowUserLogin,setShowUserLogin,
    products,
    cartItems,
    addToCart,
    updateCartItem,
    cartCount,totalCartAmount,
    removeFromCart,
    setSearchQuery,searchQuery ,
    axios
    
};
  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};

export default AppContextProvider;
