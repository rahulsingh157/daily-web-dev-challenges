function ProductCard({
    product,
    isWishlisted,
    onToggle
}) {
    return (
        <div className="product-card">

            <div className="product-image">
                {product.emoji}
            </div>

            <h2>{product.name}</h2>

            <p className="price">
                ₹{product.price.toLocaleString("en-IN")}
            </p>

            <button
                className={isWishlisted ? "wishlist-btn active" : "wishlist-btn"}
                onClick={() => onToggle(product.id)}
            >
                {isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
                {isWishlisted ? " ❤️" : " 🤍"}
            </button>

        </div>
    );
}

export default ProductCard;