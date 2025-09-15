const express = require("express");
const Product = require("../models/Product");
const Review = require("../models/Review");
const router = express.Router(); // mini instance


router.get("/products",async (req,res)=>{
    const products = await Product.find();
    res.render("products/index",{products});
});





//to show the form 

router.get("/products/new",(req,res)=>{
    res.render("products/new");
})

//to actually add the product
router.post("/products",async (req,res)=>{
    let{ name, price, image, desc } = req.body;
    await Product.create({name,price,image,desc});
    res.redirect("/products");
})


// to show a single product
router.get("/products/:id",async (req,res)=>{
    const {id} = req.params;
    const product = await Product.findById(id).populate('review');
    res.render("products/show",{product});
})


// from to edit a product

router.get("/products/:id/edit",async (req,res)=>{
    const {id} = req.params;
    const product = await Product.findById(id);
    res.render("products/edit",{product});
})


//to actually edit the db
router.patch("/products/:id/",async (req,res)=>{
    const{id} = req.params;
    let {name,price,image,desc} = req.body;
    await Product.findByIdAndUpdate(id,{name,price,image,desc});
    res.redirect(`/products/${id}`);
})


// to actually delete it from the DB
router.delete("/products/:id",async (req,res)=>{
    const{id} = req.params;
    const product = await Product.findById(id);
    // for(let id of product.review){
    //     await Review.findByIdAndDelete(id);
    // }
    await Product.findByIdAndDelete(product);
    res.redirect("/products");
})

module.exports = router;




