const mongoose = require("mongoose");

mongoose.connect("mongodb://localhost:27017/feedbackDB");

console.log("Database Connection File Created");