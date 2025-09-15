const mongoose = require("mongoose");
const Review = require("./Review");
const productSchema = new mongoose.Schema({
    name:{
        type: String ,
        trim : true,
        required : true
    },
    image:{
        type: String,
        trim: true ,
        //default
        },
    price:{
        type:Number,
        required:true,
        min:0
    },
    desc:{
        type:String,
        trim:true
    },
    review:[{
        type:mongoose.Schema.Types.ObjectId,
        ref :'Review'
    }]
});


productSchema.post('findOneAndDelete',async function(product){
    if(product.review.length > 0){
        await Review.deleteMany({_id:{$in:product.review}})
    }
})


const Product = mongoose.model("Product",productSchema);
module.exports = Product;