const productModel = require("../models/productModel");



async function getAllProduct(req,res) {

    try {
        const allProduct = await productModel.find();

        res.status(200).json({
            allProduct
        })
    }catch(err) {
        res.status(500).json({
            message: "something went wrong"
        })
    }
}

async function productById(req,res) {
    try {
        const {id} = req.params;
        const product = await productModel.findById(id);

        if(!product) {
            return res.status(400).json({
                message: "product not found"
            });
       }

       res.status(200).json(
        product
       );

    }catch(err) {
        res.status(500).json({
            message: err.message
        });
    }
}

async function createProduct(req,res) {
    try {
        const {name, category, price, description} = req.body;

        const newProduct = await productModel.create({
            name,
            category,
            price,
            description,
            createdAt: new Date()
        });

        res.status(201).json({
            message: "new product created",
            product: newProduct
        });
    }catch(err) {
        res.status(500).json({
            message: err.message
        })
    }
}

module.exports = {
    getAllProduct,
    productById,
    createProduct
}