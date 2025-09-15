const express = require("express");
const app = express();
const path = require("path");
const mongoose = require("mongoose");
const seedDB = require("./seed");
const productRoutes = require("./routes/product");
const reviewRoutes = require("./routes/review");
const ejsMate = require("ejs-mate");
const methodOverride = require("method-override");


mongoose.connect("mongodb://127.0.0.1:27017/shopping-gaurav-app")
.then(()=>{
    console.log("database connected successfullly")
})
.catch((err)=>{
    console.log("error",{err});
})
app.use(methodOverride("_method"));
app.engine('ejs',ejsMate);//defining engine to read ejs file
app.set('view engine',"ejs");//tellig view engine to read
app.set("views",path.join(__dirname,"views"));
app.use(express.urlencoded({extended:true}));//to parse the body
app.use(express.static(path.join(__dirname,"public")));


//seeding database
//seedDB();

app.use(productRoutes);
app.use(reviewRoutes);


app.listen(8080,()=>{
    console.log("Server connected successfully");
})
