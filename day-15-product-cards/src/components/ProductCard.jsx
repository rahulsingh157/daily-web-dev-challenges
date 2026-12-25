function ProductCard({ name, price, emoji, inStock }) {
    return (
        <div className="product-card">

            <div className="product-image">
                {emoji}
            </div>

            <h2 className="product-name">{name}</h2>

            <p className="price">
                ₹{price.toLocaleString("en-IN")}
            </p>

            <p className={inStock ? "in-stock" : "out-of-stock"}>
                {inStock ? "In Stock" : "Out of Stock"}
            </p>

        </div>
    );
}

export default ProductCard;