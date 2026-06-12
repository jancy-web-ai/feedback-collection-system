const mongoose = require("mongoose");

const FeedbackSchema = new mongoose.Schema({
    name: String,
    email: String,
    department:String,
    category:String,
    message: String,
    rating: Number,
    createdAt:{
        type:Date,
        default:Date.now
    }
});

module.exports = mongoose.model("Feedback", FeedbackSchema);