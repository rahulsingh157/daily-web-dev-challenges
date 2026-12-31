import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Products from "./pages/Products";
import About from "./pages/About";
import NotFound from "./pages/NotFound";
import "./App.css";

function App() {
    return (
        <>
            <Navbar />

            <Routes>
                {/* TODO 2: Configure Home route */}
                <Route path="/" element={<Home />} />

                {/* TODO 3: Configure Products route */}
                <Route path="/products" element={<Products />} />

                {/* TODO 4: Configure About route */}
                <Route path="/about" element={<About />} />

                {/* TODO 5: Configure fallback route */}
                <Route path="*" element={<NotFound />} />
            </Routes>
        </>
    );
}

export default App;