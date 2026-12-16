import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getProductById } from "../services/productService";

function ProductDetails(){
    const { id } =useParams();
    const [ product,setProduct ]=useState(null);
    const [ loading,setLoading ]=useState(true);
    const [ error, setError ]=useState("");

    useEffect(()=>{
        const fetchProduct=async()=>{
            try{
                setLoading(true);
                setError("");

                const data=await getProductById(id);
                setProduct(data.product || data);
            }catch(err){
                setError(
                    err.response?.data?.message || "Unable to load product details."
                );
            }finally{
                setLoading(false);
            }
        };
        fetchProduct();

    },[id]);

    if(loading){
        return <h4 className="text-center">Loading product...</h4>;

    }
    if(error){
        return(
            <div className="text-center">

                <h4>{error}</h4>
                <Link to="/products" className="btn btn-primary mt-3">
                    Back TO Products
                </Link>
            </div>
        );
    }

    if(!product){
        return <h4>Product Not Found</h4>;
    }

    return(
        <div className="row g-4">
            <div className="col-md-6">
                <img
                    src={product.image || "https://placehold/co/600x400?text=Product"}
                    alt={product.name}
                    className="img-fluid rounded shadow-sm"
                    style={{
                        width:"100%",
                        maxHeight:"450px",
                        objectFit:"contain"
                    }}
                />
            </div>
                    
            <div className="col-md-6">
                <h2>{product.name}</h2>

                <p className="text-muted">
                    Brand: {product.brand}
                </p>

                <h3 className="text-primary">
                    ₹{Number(product.price).toLocaleString("en-IN")}
                </h3>

                <p>{product.description}</p>

                <p>
                    Category: <strong>{product.category}</strong>
                </p>

                <p>
                    Availability:{" "}
                    {product.stock > 0 ? (
                        <span className="text-success">
                            In Stock ({product.stock} available)
                        </span>
                    ) : (
                        <span className="text-danger">Out of Stock</span>
                    )}
                </p>

                <Link to="/products" className="btn btn-outline-secondary">
                    Back to Products
                </Link>
            </div>
        </div>
    );
}

export default ProductDetails;