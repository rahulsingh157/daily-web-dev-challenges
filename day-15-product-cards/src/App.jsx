import ProductCard from "./components/ProductCard";
import "./App.css";

const products = [
    {
        id: 1,
        name: "Laptop",
        price: 54999,
        emoji: "💻",
        inStock: true
    },
    {
        id: 2,
        name: "Smartphone",
        price: 15999,
        emoji: "📱",
        inStock: true
    },
    {
        id: 3,
        name: "Headphones",
        price: 1499,
        emoji: "🎧",
        inStock: false
    },
    {
        id: 4,
        name: "Keyboard",
        price: 999,
        emoji: "⌨️",
        inStock: true
    }
];

function App() {
    return (
        <div className="container">
            <h1>Product Catalogue</h1>
            <p>Welcome to our product catalogue!</p>
            <div className="product-grid">
                {products.map((product) => (
                    <ProductCard
                        key={product.id}
                        name={product.name}
                        price={product.price}
                        emoji={product.emoji}
                        inStock={product.inStock}
                    />
                ))}
            </div>
        </div>
    );
}

export default App;