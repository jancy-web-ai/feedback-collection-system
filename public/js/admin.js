fetch("/stats")
.then(response => response.json())
.then(data => {

    document.getElementById("users").innerText =
        data.totalUsers;

    document.getElementById("feedback").innerText =
        data.totalFeedback;

});
fetch("/average-rating")
.then(response => response.json())
.then(data => {

    document.getElementById("averageRating").innerText =
        "⭐ " + data.averageRating;

});