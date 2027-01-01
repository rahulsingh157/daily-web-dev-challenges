export default function SearchBar({
    query,
    onQueryChange
}) {
    return (
        <input
            className="search-input"
            type="search"
            placeholder="Search products..."
            aria-label="Search products"
            value={query}
            onChange={e => onQueryChange(e.target.value)}
        />
    );
}