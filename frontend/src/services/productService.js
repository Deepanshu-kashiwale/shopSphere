
import axios from "axios";

// Create Axios instance
const API = axios.create({
    baseURL: import.meta.env.VITE_API_URL + "/api"
});

// Fetch products
export const getProducts = async (params = {}) => {

    const response = await API.get("/products", {
        params
    });

    return response.data;
};

// Fetch single product
export const getProductById = async (id) => {

    const response = await API.get(`/products/${id}`);

    return response.data;
};
