import React, {useState} from "react";
import axios from 'axios';
import { useNavigate } from "react-router-dom";
const API_URL = process.env.REACT_APP_API_URL;


export default function AddProduct() {
    const navigate = useNavigate();

    const [product, setProduct] = useState({
        name: "",
        price: "",
        category: "",
        description: ""
    });

    const handleChange = (e) => {
        setProduct({
            ...product,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try{
            const res = await axios.post(`${API_URL}/api/products/createProduct`, product);
            console.log("Saved", res.data);
            alert("product added successfully");
            navigate("/");
        }  catch(err) {
            console.log(err);
        }
    }

    return (
        <div className="container mt-4">
            <h2>Add Product Form</h2>

            <form onSubmit={handleSubmit}>
                <input name="name" value={product.name} className="form-control mb-2" placeholder="Name" onChange={handleChange}/>
                <input name="price" value={product.price} className="form-control mb-2" placeholder="Price" onChange={handleChange}/>
                <input name="category" value={product.category} className="form-control mb-2" placeholder="Category" onChange={handleChange}/>
                <textarea name="description" value={product.description} className="form-control mb-2" placeholder="Description" onChange={handleChange}/>

                <button className="btn btn-primary">
                    Submit
                </button>
            </form>
        </div>
    );
}