require("./db");

const express = require("express");
const app = express();


app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const userRoutes = require("./routes/userRoutes");
app.use(userRoutes);

const feedbackRoutes = require("./routes/feedbackRoutes");
app.use(feedbackRoutes);
app.use(express.static("public"));
app.listen(3000, () => {
    console.log("Server running on port 3000");
});