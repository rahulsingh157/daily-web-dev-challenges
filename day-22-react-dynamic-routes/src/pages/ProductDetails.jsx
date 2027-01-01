import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";

const API_URL = "https://dummyjson.com/products";

function ProductDetails() {
    // TODO 3: Read id using useParams()
    const { id } = useParams();
    // const id = "1";

    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [notFound, setNotFound] = useState(false);

    useEffect(() => {
        const controller = new AbortController();

        async function fetchProduct() {
            try {
                setLoading(true);
                setError("");
                setProduct(null);
                setNotFound(false);

                // TODO 4: Build the API URL using id
                const response = await fetch(
                    `${API_URL}/${encodeURIComponent(id)}`,
                    { signal: controller.signal }
                );

                if (response.status === 404) {
                    if (!controller.signal.aborted) {
                        setNotFound(true);
                    }
                    return;
                }

                if (!response.ok) {
                    throw new Error(
                        "Failed to fetch product"
                    );
                }

                const data = await response.json();

                if (!controller.signal.aborted) {
                    setProduct(data);
                }
            } catch (err) {
                if (!controller.signal.aborted) {
                    setError(err.message);
                }
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        }

        fetchProduct();

        return () => controller.abort();

        // TODO 5: Add the correct dependency
        
    }, [id]);

    return (
        <div className="container">

            {/* TODO 6: Add Back to Products Link */}
            <Link to="/products" className="back-link">
                &larr; Back to Products
            </Link>


            {loading && (
                <div className="status">
                    Loading product...
                </div>
            )}

            {!loading && error && (
                <div
                    className="status error"
                    role="alert"
                >
                    {error}
                </div>
            )}

            {!loading && notFound && (
                <div className="status">
                    <h2>Product not found</h2>
                    <p>
                        The requested product does not exist.
                    </p>
                </div>
            )}

            {!loading && !error && product && (
                <div className="product-details">
                    <img
                        className="detail-image"
                        src={product.thumbnail}
                        alt={product.title}
                    />

                    <div className="detail-content">
                        {/* TODO 7: Display product title */}
                        <h1>{product.title}</h1>

                        {/* TODO 8: Display category */}
                        <p>{product.category}</p>

                        {/* TODO 9: Display price */}
                        <p className="detail-price">${product.price}</p>

                        {/* TODO 10: Display rating */}
                        <p className="detail-rating">Rating: {product.rating}</p>

                        {/* TODO 11: Display description */}
                        <p className="detail-description">{product.description}</p>

                        {/* TODO 12: Display stock */}
                        <p className="stock">
                            {product.stock > 0 ? (
                                <span className="in-stock">In Stock</span>
                            ) : (
                                <span className="out-of-stock">Out of Stock</span>
                            )}
                        </p>
                    </div>
                </div>
            )}
        </div>
    );
}

export default ProductDetails;