const express = require("express");
const router = express.Router();
const User = require("../models/User");

router.post("/register", async (req, res) => {
    try {
        const user = new User(req.body);
        await user.save();

        res.send("User Registered Successfully");
    } catch (error) {
        res.send(error.message);
    }
});
router.post("/login", async (req, res) => {

    const user = await User.findOne({
        email: req.body.email
    });

    if (!user) {
        return res.send("User Not Found");
    }

    if (user.password !== req.body.password) {
        return res.send("Invalid Password");
    }

    res.redirect("/dashboard.html");

});

module.exports = router;