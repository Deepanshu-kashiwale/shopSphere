import axios from 'axios';

//create axios instance
const API=axios.create({
    baseURL:import.meta.env.VITE_API_URL+"/api"
});

//fetch products
export const getProducts=async(params={})=>{
    const response=await API.get("/products",{params
    });
    return response.data;
}   

//fetch single product
export const getProductId=async(id)=>{
    const response=await API.get(`/products/${id}`);
    return response.data;
}