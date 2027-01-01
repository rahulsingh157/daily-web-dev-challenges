import { Link } from "react-router-dom";

function NotFound() {
    return (
        <div className="page not-found">
            <h1>404</h1>

            <h2>Page Not Found</h2>

            <p>The requested page does not exist.</p>

            <Link to="/">Go back to Home</Link>

        </div>
    );
}

export default NotFound;