const express = require("express");

const router = express.Router();

const productController = require("../controllers/productController.js");

router.get("/allProduct", productController.getAllProduct);
router.get("/:id", productController.productById);
router.post("/createProduct", productController.createProduct);

module.exports = router;