const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config({
  path: __dirname + "/.env"
});

console.log("MONGO_URI loaded:", Boolean(process.env.MONGO_URI));

const app = express()
app.use(express.json())
app.use(cors())

const product = mongoose.model("product",
  {productname : String,
  category :String,
  price :Number,
  stock:Number,
  image:String},"product")


mongoose.connect(process.env.MONGO_URI)
.then(()=>console.log("database connected"))
.catch((error) => console.log("DB connection error:", error.message))

app.post("/add",async function(req,res){

 try{
  const response = await product.create(req.body);
  res.json(response);
 }
  
catch(error){
    res.status(500).json({message:"Error adding Product"})
  }
})

app.get("/product", async function(req,res){

try{
  const data = await product.find();
  res.json(data)
}
catch(error){
  console.log(error);
  res.status(500).json({message : "unable to fetch products"});
}
})

app.delete("/delete/:id",async function(req,res){

  try{
    const data = await product.findByIdAndDelete(req.params.id);
    res.json(data)
    console.log(data)
  }
  catch(error){
    res.status(500).json({message: "unable to delete"})
  }

})

app.put("/update", async function(req, res) {
  try {
    const data = await product.findByIdAndUpdate(
      req.body.id,
      {
        productname: req.body.productname,
        category: req.body.category,
        price: req.body.price,
        stock: req.body.stock
      },
      { new: true }
    );

    res.json(data);

  } catch(error) {
    res.status(500).json({message: "Unable to update"});
  }
});

app.listen(5000,()=>{

  console.log("server started...")
})