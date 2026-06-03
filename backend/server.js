const express = require("express");
const mongoose = require("mongoose");
const productRoutes = require("./routes/productRoute");
const cors = require('cors');

const dotenv = require("dotenv");
dotenv.config();

const app = express();
app.use(express.json());
app.use(cors());

app.get("/", (req,res) => {
    res.send("hello");
})

app.use("/api/products", productRoutes);

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB Connected");
  })
  .catch((err) => {
    console.error("Connection Error:", err);
});



app.listen(3000, () => {
    console.log("server is listing on port 3000");
})