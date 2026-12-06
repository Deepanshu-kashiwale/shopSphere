import { Link } from "react-router-dom";
import { FaShoppingCart } from "react-icons/fa";

function Navbar() {
    return (
        <nav className="navbar navbar-expand-lg bg-dark navbar-dark">
            <div className="container">
                <Link className="navbar-brand fw-bold" to="/">
                    <fa-store className="me-2" />
                    ShopSphere
                </Link>
                <div className="d-flex gap-3">
                    <Link className="nav-link text-white" to="/">
                        Home
                    </Link>                
                    <Link className="nav-link text-white" to="/products">
                        Products
                    </Link>
                
                    <Link className="nav-link text-white" to="/cart">
                        <FaShoppingCart />
                    </Link>
                </div>
            </div>
        </nav>
    );
}

export default Navbar;