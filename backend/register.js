const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config({
  path: __dirname + "/.env"
});

console.log("MONGO_URI loaded:", Boolean(process.env.MONGO_URI));

const app = express();

app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch((error) => console.log("DB error:", error));

// Schema
const athleteSchema = new mongoose.Schema({
  fullname: String,
  age: String,
  sports: String,
  joinDate: String,
  status: String
});

// Model - use existing athletics collection
const List = mongoose.model("athletics", athleteSchema, "athletics");

// GET - Display athletes
app.get("/athletelist", async (req, res) => {
  try {
    const data = await List.find();
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST - Add athlete
app.post("/add", async (req, res) => {
  try {
    const data = await List.create(req.body);
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// PUT - Update athlete
app.put("/update", async (req, res) => {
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
    res.status(500).json({ message: error.message });
  }
});

// DELETE - Delete athlete
app.delete("/delete/:id", async (req, res) => {
  try {
    const data = await List.findByIdAndDelete(req.params.id);

    if (!data) {
      return res.status(404).json({ message: "Athlete not found" });
    }

    res.json(data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Server
app.listen(5000, () => {
  console.log("Server running on port 5000");
});
