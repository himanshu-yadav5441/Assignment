import React, { useEffect, useState } from 'react';
import { Link } from "react-router-dom";


export default function Navbar() {
    return (
        <div style={{ backgroundColor: " #3385ff"}}>
            <nav className="navbar navbar-expand-lg navbar-light">
                <div className="container-fluid justify-content-start">
                    <Link className="navbar-brand" to="/">All Products</Link>
                    <Link className="navbar-brand" to="/add-product">Add Product</Link>
                </div>
                
            </nav>
        </div>
    );
}