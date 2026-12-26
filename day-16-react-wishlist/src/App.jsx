import { useState } from "react";
import ProductCard from "./components/ProductCard";
import "./App.css";

const products = [
    { id: 1, name: "Laptop", price: 54999, emoji: "💻" },
    { id: 2, name: "Smartphone", price: 15999, emoji: "📱" },
    { id: 3, name: "Headphones", price: 1499, emoji: "🎧" },
    { id: 4, name: "Keyboard", price: 999, emoji: "⌨️" }
];

function App() {

    // TODO 1: Initialize wishlist state
    const [wishlist, setWishlist] = useState([]);

    function toggleWishlist(id) {
        setWishlist(prev => {
            if (prev.includes(id)) {
                return prev.filter(itemId => itemId !== id);
            } else {
                return [...prev, id];
            }
        });
    }

    return (
        <div className="container">

            <header>
                <h1>Product Catalogue</h1>
                <span>❤️ {wishlist.length}</span>
            </header>

            <div className="product-grid">
                {products.map(product => (
                    <ProductCard
                        key={product.id}
                        product={product}
                        isWishlisted={wishlist.includes(product.id)}
                        onToggle={toggleWishlist}
                    />
                ))}
            </div>

            <section className="wishlist">
                <h2>My Wishlist ({wishlist.length})</h2>

                {/* TODO 4: Display saved products */}
                {wishlist.length > 0 ? (
                    <div className="wishlist-items">
                        {wishlist.map(id => {
                            const product = products.find(p => p.id === id);
                            return (
                                <div key={product.id} className="wishlist-item">
                                    <span>{product.emoji}</span>
                                    <span>{product.name}</span>
                                    <button
                                        className="remove-btn"
                                        onClick={() => toggleWishlist(product.id)}
                                    >
                                        Remove
                                    </button>
                                </div>
                            );
                        })}
                    </div>
                ) : (
                    <p className="empty">Your wishlist is empty.</p>
                )}

                {/* TODO 5: Handle empty wishlist */}
                
            </section>

        </div>
    );
}

export default App;