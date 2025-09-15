const mongoose = require("mongoose");
const product = require("./models/Product.js");

//creating an array


const products = [
    {
        name:"Iphone 15 pro",
        price:120000,
        desc:"The iPhone 15 Pro is a high-end smartphone developed by Apple Inc.",
        image:"https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/iphone-15-pro-model-unselect-gallery-1-202309?wid=5120&hei=2880&fmt=jpeg&qlt=80&.v=1692923778669"
    },
    {
        name:"Oneplus 11R",
        price:100000,
        image:"https://m.media-amazon.com/images/I/61i8v+1+W3L._SX679_.jpg",
        desc:"kharid le bhai achha offer hai"
    },
    {
        name:"Macbook pro 2023",
        price:250000,
        desc:"The MacBook Pro 2023 is a high-performance laptop designed and manufactured by Apple Inc.",
        image:"https://m.media-amazon.com/images/I/71an9eiBxpL._SX466_.jpg"
    },
    {
        name:"Sony WH-1000XM5",
        price:35000,
        image:"https://m.media-amazon.com/images/I/71o8Q5XJS5L._SX679_.jpg",
        desc:"The Sony WH-1000XM5 is a premium pair of wireless noise-canceling headphones .",
    },
    {
        name:"Apple Watch Series 9",
        image:"https://m.media-amazon.com/images/I/71bf9IpGjtL._SX679_.jpg",
        price:50000,
        desc:"The Apple Watch Series 9 is the latest iteration of Apple's popular smartwatch lineup.",
    }
];


async function seedDB(){
    await product.insertMany(products);
    console.log("data seeded successfully");
}


module.exports = seedDB;