
import { Link } from "react-router-dom";
import { FaShoppingCart } from "react-icons/fa";

function ProductCard({ product }) {

    return (
        <div className="card h-100 shadow-sm">

            <img
                src={product.image || "https://placehold.co/400x300?text=Product"}
                className="card-img-top"
                alt={product.name}
                style={{
                    height: "200px",
                    objectFit: "contain",
                    padding: "15px"
                }}
            />

            <div className="card-body d-flex flex-column">

                <h5 className="card-title">
                    {product.name}
                </h5>

                <p className="text-secondary small">
                    {product.brand}
                </p>

                <p className="card-text text-secondary">
                    {product.description}
                </p>

                <h5 className="text-success fw-bold">
                    ₹{product.price.toLocaleString("en-IN")}
                </h5>

                <p className="small">
                    Stock: {product.stock}
                </p>

                <div className="mt-auto">

                    <Link
                        to={`/products/${product._id}`}
                        className="btn btn-dark w-100"
                    >
                        <FaShoppingCart className="me-2" />
                        View Product
                    </Link>

                </div>

            </div>

        </div>
    );
}

export default ProductCard;
