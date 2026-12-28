import { useState, useEffect } from "react";
import "./App.css";

const API_URL = "https://dummyjson.com/products?limit=8";

function App() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const controller = new AbortController();

        async function fetchProducts() {
            try {
                setLoading(true);

                const response = await fetch(API_URL, {
                    signal: controller.signal
                });

                if (!response.ok) {
                    throw new Error("Failed to fetch products");
                }
                const data = await response.json();
                if (!controller.signal.aborted) {
                    setProducts(data.products);
                }

            } catch (err) {
                  if (!controller.signal.aborted) {
                      setError(err.message);
                  }
              }
            finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        }

        fetchProducts();

        return () => controller.abort();
    }, []);

    return (
        <div className="container">
            <h1>Product Catalogue</h1>
            <p className="subtitle">
                API-powered React application
            </p>

            {loading && (
                <div className="status">
                    <p>Loading products...</p>
                </div>
            )}

            {error && (
                <div className="status error">
                    <p>{error}</p>
                </div>
            )}

            {!loading && !error && products.length === 0 && (
                <div className="status">
                    <p>No products found</p>
                </div>
            )}

            {!loading && !error && products.length > 0 && (
                <>
                    <p>{products.length} products found</p>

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
                            </div>
                        ))}
                    </div>
                </>
            )}
        </div>
    );
}

export default App;