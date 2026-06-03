
import ModelViewer from "../components/ModelViewer";
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
const API_URL = process.env.REACT_APP_API_URL;

export default function ProductDetail() {
    const { id } = useParams();

    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        axios
            .get(`${API_URL}/api/products/${id}`)
            .then((res) => {
                setProduct(res.data);
                setLoading(false);
            })
            .catch((err) => {
                console.log(err);
                setError("Failed to load product");
                setLoading(false);
            });
    }, [id]);

    if (loading) {
        return (
            <div className="container mt-4">
                <h3>Loading...</h3>
            </div>
        );
    }

    // Error state
    if (error) {
        return (
            <div className="container mt-4">
                <h3 className="text-danger">{error}</h3>
            </div>
        );
    }

    // Safety check (optional but good)
    if (!product) {
        return (
            <div className="container mt-4">
                <h3>No product found</h3>
            </div>
        );
    }

    return (
        <div className="container mt-4">
            <div className="card p-4 shadow">
                <h2>{product.name}</h2>

               
                <ModelViewer modelUrl={product.modelUrl} />
                <p>₹{product.price}</p>
                <p>{product.category}</p>
                <p>{product.description}</p>
            </div>
        </div>
    );
}