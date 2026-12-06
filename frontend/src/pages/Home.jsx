import { Link } from "react-router-dom";

function Home(){
    return(
        <div className="container mt-5 text-center">
            <h1 className="display-4 fw-bold">Welcome to ShopSphere</h1>
            
            <p className="lead text-secondary">
                Discover products at amazing prices. Start shopping now!
            </p>
        
            <Link to="/products" className="btn btn-dark btn-lg mt-3">
                Browse Products
            </Link>
        </div>

    );
}

export default Home;