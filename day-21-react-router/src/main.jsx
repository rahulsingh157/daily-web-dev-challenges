import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import "./index.css";

createRoot(document.getElementById("root")).render(
    <StrictMode>
        {/* TODO 1: Wrap App with BrowserRouter */}
        <BrowserRouter>
            <App />
        </BrowserRouter>
    </StrictMode>
);