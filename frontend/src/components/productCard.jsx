import {Link } from "react-router-dom";
import { FaShoppingCart } from "react-icons/fa";

function ProductCard({ product}){
    console.log("Product received:", product);
    console.log("Product ID:", product?._id);

    return(
        <div className="product-card">
            <img
                src={product.image || "https://via.placeholder.com/150"}
                className="card-img-top"
                alt={product.name}
                style={{
                    height: "200px",
                    objectFit: "contain",
                    padding: "15px"
                 }}
            />
            <div className="card-body f-flex flex-column">
                <h5 className="card-title">{product.name}</h5>
                <p className="text-secondary small">{product.brand}</p>
                <p className="card-text text-secondary">{product.description}</p>
                <h5 className="text-success fw-bold"> ₹{product.price.toLocaleString("en-IN")}</h5>
                <p className="small" >Stock: {product.stock}</p>
                <div className="mt-auto">
                    <Link to={`/products/${product._id}`} className="me-2">
                        <FaShoppingCart className="me2"/>
                    </Link>
                </div>
            </div>
        </div>
    );
}

export default ProductCard;