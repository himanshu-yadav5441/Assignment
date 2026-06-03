const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
    name: {
        type: String
    },
    category: {
        type: String
    },
    price: {
        type: Number
    },
    description: {
        type: String
    },
    createdAt: Date
})

const Product = mongoose.model("Product", productSchema);

module.exports = Product;