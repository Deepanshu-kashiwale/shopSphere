import axios from 'axios';

//create axios instance
// const API=axios.create({
//     baseURL:import.meta.env.VITE_API_URL+"/api"
// });
const rootUrl = (import.meta.env.VITE_API_URL || "http://localhost:5000").replace(/\/+$/, "");
const API = axios.create({
  baseURL: `${rootUrl}/api`,
});
//fetch products
export const getProducts=async(params={})=>{
    const cleanParams=Object.fromEntries(
        Object.entries(params).filter(
            ([, value])=>value !== "" && value !== null && value !==undefined
        )
    );
    const response=await API.get("/products",{params:cleanParams
    });
    return response.data;
}   

//fetch single product
export const getProductById=async(id)=>{
    const response=await API.get(`/products/${id}`);
    return response.data;
}