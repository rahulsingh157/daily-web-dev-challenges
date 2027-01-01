import { Link } from "react-router-dom";

function Home() {
    return (
        <div className="page hero">
            <h1>Discover your favourite products</h1>

            <p>
                Explore our collection of products
                in one place.
            </p>

            {/* TODO: Navigate to Products using Link */}
            <Link to="/products" className="primary-btn">
                Browse Products
            </Link>
        </div>
    );
}

export default Home;