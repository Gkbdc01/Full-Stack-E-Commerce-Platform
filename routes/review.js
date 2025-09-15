const express = require('express');
const Product = require('../models/Product');
const Review = require('../models/Review');
const router = express.Router();

router.post('/products/:id/review',async (req,res)=>{
    let{id} = req.params;
    let{rating,comment} = req.body;
    const product = await Product.findById(id);
    const review = new Review({rating,comment});
    product.review.push(review);
    await product.save();
    await review.save();
    res.redirect(`/products/${id}`);
})



module.exports = router;