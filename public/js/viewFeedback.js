fetch("/all-feedback")
.then(response => response.json())
.then(data => {

    let tableBody = document.getElementById("tableBody");

    data.forEach(feedback => {

        tableBody.innerHTML += `
        <tr>
            <td>${feedback.name}</td>
            <td>${feedback.email}</td>
            <td>${feedback.department}</td>
            <td>${feedback.category}</td>
            <td>${feedback.message}</td>
            <td>
            <button onclick="deleteFeedback"('${feedback._id}')">Delete
            </button>
            <td>
        </tr>

        `;
        function searchFeedback() {

    let input =
        document.getElementById("searchInput")
        .value
        .toLowerCase();

    let rows =
        document.querySelectorAll("#tableBody tr");

    rows.forEach(row => {

        let name =
            row.cells[0].innerText.toLowerCase();

        if (name.includes(input)) {

            row.style.display = "";

        } else {

            row.style.display = "none";

        }

    });

}
    });

});