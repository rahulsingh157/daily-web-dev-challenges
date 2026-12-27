import { useState } from "react";
import "./App.css";

const initialProducts = [
    {
        id: 1,
        name: "Laptop",
        price: 54999,
        category: "Electronics"
    },
    {
        id: 2,
        name: "Keyboard",
        price: 999,
        category: "Accessories"
    }
];

const initialForm = {
    name: "",
    price: "",
    category: ""
};

function App() {
    const [products, setProducts] = useState(initialProducts);

    const [form, setForm] = useState(initialForm);

    const [errors, setErrors] = useState({});

    function handleChange(e) {

        const { name, value } = e.target;
        setForm(prevForm => ({
            ...prevForm,
            [name]: value
        }));
    }

    function validateForm() {
        const newErrors = {};

        if (!form.name.trim()) {
            newErrors.name = "Product name is required";
        }else if (form.name.trim().length < 3) {
            newErrors.name = "Enter at least 3 characters";
        }

        const price = Number(form.price);

        if (!form.price.trim()) {
            newErrors.price = "Price is required";
        } else if (!Number.isFinite(price) || price <= 0) {
            newErrors.price = "Price must be a valid positive number";
        }

        if (!form.category) {
            newErrors.category = "Category is required";
        }


        return newErrors;
    }

    function handleSubmit(e) {
        e.preventDefault();

        const newErrors = validateForm();

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }

        const newProduct = {
            id: crypto.randomUUID(),
            name: form.name.trim(),
            price: Number(form.price),
            category: form.category
        };
        setProducts(prevProducts => [...prevProducts, newProduct]);
        setErrors({});

        setForm(initialForm);
    }

    return (
        <div className="container">
            <h1>Product Manager</h1>

            <form onSubmit={handleSubmit} noValidate>

                <label htmlFor="name">Product Name</label>
                <input
                    id="name"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Enter product name"
                />
                {errors.name && (
                    <p className="error">{errors.name}</p>
                )}

                <label htmlFor="price">Price (₹)</label>
                <input
                    id="price"
                    type="number"
                    name="price"
                    value={form.price}
                    onChange={handleChange}
                    placeholder="Enter price"
                />
                {errors.price && (
                    <p className="error">{errors.price}</p>
                )}

                <label htmlFor="category">Category</label>
                <select
                    id="category"
                    name="category"
                    value={form.category}
                    onChange={handleChange}
                >
                    <option value="">Select category</option>
                    <option value="Electronics">Electronics</option>
                    <option value="Accessories">Accessories</option>
                    <option value="Other">Other</option>
                </select>

                {errors.category && (
                    <p className="error">{errors.category}</p>
                )}

                <button type="submit">Add Product</button>

            </form>

            <h2>Product Catalogue ({products.length})</h2>

            <div className="product-list">
                {products.map(product => (
                    <div className="product-card" key={product.id}>
                        <div>
                            <h3>{product.name}</h3>
                            <p>{product.category}</p>
                        </div>

                        <strong>
                            ₹{product.price.toLocaleString("en-IN")}
                        </strong>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default App;