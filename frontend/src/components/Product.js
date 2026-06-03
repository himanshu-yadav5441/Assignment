import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
const API_URL = process.env.REACT_APP_API_URL;


export default function Products() {
    const [products, setProducts] = useState([]);
    const [search, setSearch] = useState("");
    const navigate = useNavigate();

    useEffect(() => {
        axios
            .get(`${API_URL}/api/products/allProduct`)
            .then((res) => {
                setProducts(res.data.allProduct);
            })
            .catch((err) => {
                console.log(err);
            });
    }, []);

    const filteredProducts = products.filter((product) =>
        product.name.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="container mt-4">

            <input
                type="text"
                className="form-control mb-4"
                placeholder="Search product by name..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />

           
            <div className="row">
                {filteredProducts.map((product) => (
                    <div key={product._id} className="col-md-4 mb-4">
                        <div className="card h-100 shadow-sm">
                            <div className="card-body">
                                <h4 className="card-title">{product.name}</h4>

                                <p className="card-text">₹{product.price}</p>
                                <p className="card-text">{product.category}</p>

                                <button
                                    onClick={() => navigate(`/product/${product._id}`)}
                                    type="button"
                                    className="btn btn-primary w-100"
                                >
                                    View Detail
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
            {filteredProducts.length === 0 && (
                <h5 className="text-center mt-4">
                    No products found
                </h5>
            )}
        </div>
    );
}