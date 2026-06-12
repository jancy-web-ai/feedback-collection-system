const express = require("express");
const router = express.Router();
const Feedback = require("../models/Feedback");

router.post("/feedback", async (req, res) => {

    try {

        const feedback = new Feedback({
            name: req.body.name,
            email: req.body.email,
            department: req.body.department,
            category: req.body.category,
            message: req.body.message,
            rating: req.body.rating 
        });

        await feedback.save();

        res.send("Feedback Submitted Successfully");

    } catch (error) {

        res.send(error.message);

    }

});
router.get("/all-feedback", async (req, res) => {

    try {

        const feedbacks = await Feedback.find();

        res.json(feedbacks);

    } catch (error) {

        res.send(error.message);

    }

});
const User = require("../models/User");

router.get("/stats", async (req, res) => {

    const totalUsers = await User.countDocuments();

    const totalFeedback = await Feedback.countDocuments();

    res.json({
        totalUsers,
        totalFeedback
    });

});
router.get("/average-rating", async (req, res) => {

    const feedbacks = await Feedback.find();

    let total = 0;

    feedbacks.forEach(feedback => {
        total += Number(feedback.rating);
    });

    const average =
        feedbacks.length > 0
        ? (total / feedbacks.length).toFixed(1)
        : 0;

    res.json({
        averageRating: average
    });

});

module.exports = router;