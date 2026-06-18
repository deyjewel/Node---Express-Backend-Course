// MongoDB & Mongoose live-coding template
const express = require('express');
const mongoose = require('mongoose');

const app = express();
app.use(express.json());

const MONGO_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/live_class_db';

// TODO 1: Establish connection using mongoose.connect
// TODO 2: Define a Product Schema (name: string required, price: number required, category: string enum)
// TODO 3: Compile the Schema into a Model named 'Product'
// TODO 4: Define a POST route '/products' to create a new Product
// TODO 5: Define a GET route '/products' to fetch all products from the database

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Mongoose basics server is running on port ${PORT}...`);
});
