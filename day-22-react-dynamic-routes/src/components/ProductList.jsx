import { Link } from "react-router-dom";

function ProductList({ products }) {
    if (products.length === 0) {
        return (
            <div className="empty-search">
                <h3>No matching products</h3>
                <p>Try a different search term.</p>
            </div>
        );
    }

    return (
        <div className="product-grid">
            {products.map(product => (
                <div
                    className="product-card"
                    key={product.id}
                >
                    <img
                        src={product.thumbnail}
                        alt={product.title}
                    />

                    <h3>{product.title}</h3>

                    <p className="category">
                        {product.category}
                    </p>

                    <strong className="price">
                        ${product.price.toFixed(2)}
                    </strong>
                    <Link
                        to={`/products/${product.id}`}
                        className="details-btn"
                    >
                        View Details
                    </Link>

                    
                </div>
            ))}
        </div>
    );
}

export default ProductList;