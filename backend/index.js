
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

require("dotenv").config({
  path: __dirname + "/.env"
});

console.log("MONGO_URI loaded:", Boolean(process.env.MONGO_URI));

const app = express();

app.use(cors());
app.use(express.json());

// PRODUCT MODEL
const productSchema = new mongoose.Schema({
  productname: String,
  category: String,
  price: Number,
  stock: Number,
  image: String
});

const Product = mongoose.model("product", productSchema, "product");

// ATHLETE MODEL
const athleteSchema = new mongoose.Schema({
  fullname: String,
  age: String,
  sports: String,
  joinDate: String,
  status: String
});

const List = mongoose.model("athletics", athleteSchema, "athletics");

// ---------------- PRODUCT ROUTES ----------------

// Add product
app.post("/add", async (req, res) => {
  try {
    const response = await Product.create(req.body);
    res.json(response);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Error adding Product" });
  }
});

// Display products
app.get("/product", async (req, res) => {
  try {
    const data = await Product.find();
    res.json(data);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Unable to fetch products" });
  }
});

// Delete product
app.delete("/delete/:id", async (req, res) => {
  try {
    const data = await Product.findByIdAndDelete(req.params.id);

    if (!data) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json(data);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Unable to delete" });
  }
});

// Update product
app.put("/update", async (req, res) => {
  try {
    const data = await Product.findByIdAndUpdate(
      req.body.id,
      {
        productname: req.body.productname,
        category: req.body.category,
        price: req.body.price,
        stock: req.body.stock,
        image: req.body.image
      },
      { new: true }
    );

    if (!data) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json(data);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Unable to update" });
  }
});

// ---------------- ATHLETE ROUTES ----------------

// Display athletes
app.get("/athletelist", async (req, res) => {
  try {
    const data = await List.find();
    res.json(data);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: error.message });
  }
});

// Add athlete
app.post("/addlist", async (req, res) => {
  try {
    const data = await List.create(req.body);
    res.json(data);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: error.message });
  }
});

// Update athlete
app.put("/updatelist", async (req, res) => {
  try {
    const data = await List.findByIdAndUpdate(
      req.body.id,
      {
        fullname: req.body.fullname,
        age: req.body.age,
        sports: req.body.sports,
        joinDate: req.body.joinDate,
        status: req.body.status
      },
      { new: true }
    );

    if (!data) {
      return res.status(404).json({ message: "Athlete not found" });
    }

    res.json(data);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: error.message });
  }
});

// Delete athlete
app.delete("/deletelist/:id", async (req, res) => {
  try {
    const data = await List.findByIdAndDelete(req.params.id);

    if (!data) {
      return res.status(404).json({ message: "Athlete not found" });
    }

    res.json(data);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: error.message });
  }
});

// ---------------- CONNECT DATABASE AND START SERVER ----------------

const PORT = process.env.PORT || 5000;

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connected");

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.log("DB connection error:", error.message);
  });
