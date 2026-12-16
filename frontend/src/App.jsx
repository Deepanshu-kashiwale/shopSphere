import { useEffect, useState } from "react";
import axios from "axios";
import React from "react";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Products from "./pages/Products";
import ProductDetails from "./pages/ProductDetails"

import { Routes, Route } from "react-router-dom";

function App(){
  // const [message,setMessage]=useState("Connection...");
  // const [loading,setLoading]=useState("true");

  // useEffect(()=>{
  //   const checkBackend=async()=>{
  //     try{
  //       const response=await axios.get(
  //         `${import.meta.env.VITE_API_URL}/api/health`
  //       );
  //       setMessage(response.data.message);
  //     }catch(error){
  //       console.error(error);
  //       setMessage("Backend Connection failed");
  //     }finally{
  //       setLoading(false);
  //     }
  //   };
  //   checkBackend();

  // },[])

  // return(
  //   <div  className="container mt-5 text-center">
  //     <h1> SHOPSPHERE </h1>
  //     <p>Full Stack e-Commerce app</p>

  //     <hr />
  //     <h3>Backend connection status</h3>

  //     {loading?(
  //       <p>Checking connection....</p>
  //     ):(
  //       <p style={{color:"blue"}}>{message}</p>
  //     )}
  //   </div>
  // );

  return(
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        {/* <Route path="/cart" element={<Cart />} /> */}
        <Route path="/products/:id" element={<ProductDetails />} />
      </Routes>
    </>
  );
}

export default App;