import { useState, useEffect } from "react";
import SearchBar from "./components/SearchBar";
import Summary from "./components/Summary";
import ProductList from "./components/ProductList";
import useDebouncedValue from "./hooks/useDebouncedValue";
import "./App.css";

const API_URL = "https://dummyjson.com/products?limit=8";

function App() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [query, setQuery] = useState("");

    const debouncedQuery = useDebouncedValue(query, 500);

    useEffect(() => {
        const controller = new AbortController();

        async function fetchProducts() {
            try {
                setLoading(true);
                setError("");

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
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        }

        fetchProducts();

        return () => controller.abort();
    }, []);

    const normalizedQuery =
        debouncedQuery.trim().toLowerCase();

    const filteredProducts = products.filter(product =>
        product.title.toLowerCase().includes(normalizedQuery)
    );

    return (
        <div className="container">
            <h1>Product Catalogue</h1>

            <p className="subtitle">
                Find your favourite products
            </p>

            <SearchBar
                query={query}
                onQueryChange={setQuery}
            />

            {loading && (
                <div className="status">
                    <p>Loading products...</p>
                </div>
            )}

            {!loading && error && (
                <div className="status error" role="alert">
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
                    <Summary
                        count={filteredProducts.length}
                        total={products.length}
                    />

                    <ProductList
                        products={filteredProducts}
                    />
                </>
            )}
        </div>
    );
}

export default App;