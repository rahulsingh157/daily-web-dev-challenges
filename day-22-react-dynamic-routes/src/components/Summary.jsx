export default function Summary({ count, total }) {
    return (
        <p className="summary">
            {count} of {total} products found
        </p>
    );
}