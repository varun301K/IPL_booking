
// ========================================
// IPL TICKET BOOKING - JAVASCRIPT
// Activity 4 and Activity 5
// ========================================


// 1. TOAST NOTIFICATION FUNCTION

function showToast(message) {
    const toast = document.getElementById("toast");

    toast.textContent = message;
    toast.classList.add("show");

    setTimeout(() => {
        toast.classList.remove("show");
    }, 3000);
}


// 2. WAIT FOR HTML TO LOAD

document.addEventListener("DOMContentLoaded", function () {

    // ========================================
    // ACTIVITY 5 - DOM MANIPULATION
    // ========================================

    const demo = document.getElementById("demo");

    demo.textContent =
        "IPL 2026 brings together 10 exciting teams, passionate fans and unforgettable cricket moments!";


    // ========================================
    // TICKET PRICE DETAILS
    // ========================================

    const ticketPrices = {
        General: 800,
        Premium: 1800,
        VIP: 3500
    };


    // ========================================
    // GET BOOKING FORM ELEMENTS
    // ========================================

    const bookingForm = document.getElementById("booking-form");

    const matchInput = document.getElementById("match");
    const standInput = document.getElementById("stand");
    const quantityInput = document.getElementById("quantity");

    const nameInput = document.getElementById("name");
    const emailInput = document.getElementById("email");
    const phoneInput = document.getElementById("phone");


    // BOOKING SUMMARY ELEMENTS

    const summaryMatch = document.getElementById("summary-match");
    const summaryStand = document.getElementById("summary-stand");
    const summaryQuantity = document.getElementById("summary-quantity");
    const summaryTotal = document.getElementById("summary-total");


    // ========================================
    // UPDATE BOOKING SUMMARY
    // ========================================

    function updateSummary() {

        const match = matchInput.value;
        const stand = standInput.value;

        let quantity = Number(quantityInput.value);

        if (!Number.isInteger(quantity) || quantity < 1 || quantity > 10) {
            quantity = 1;
        }

        const price = ticketPrices[stand] || 0;
        const total = price * quantity;

        summaryMatch.textContent = match || "Not selected";
        summaryStand.textContent = stand || "Not selected";
        summaryQuantity.textContent = quantity;
        summaryTotal.textContent = total.toLocaleString("en-IN");
    }


    // LISTEN FOR CHANGES

    matchInput.addEventListener("change", updateSummary);
    standInput.addEventListener("change", updateSummary);
    quantityInput.addEventListener("input", updateSummary);


    // ========================================
    // ACTIVITY 4 - FILTER MATCHES
    // ========================================

    const teamFilter = document.getElementById("team-filter");

    const matchRows = document.querySelectorAll("#match-list tr");

    teamFilter.addEventListener("change", function () {

        const selectedTeam = teamFilter.value;

        matchRows.forEach(function (row) {

            const teams = row.dataset.teams;

            if (
                selectedTeam === "all" ||
                teams.split(" ").includes(selectedTeam)
            ) {
                row.style.display = "";
            } else {
                row.style.display = "none";
            }

        });

    });


    // ========================================
    // BOOK BUTTON - SMOOTH SCROLL
    // ========================================

    const bookButtons = document.querySelectorAll(".book-btn");

    bookButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const selectedMatch = button.dataset.match;

            matchInput.value = selectedMatch;

            updateSummary();

            document.getElementById("booking").scrollIntoView({
                behavior: "smooth"
            });

            showToast("Selected " + selectedMatch + "! Complete your booking.");

        });

    });


    // ========================================
    // ACTIVITY 4 - BOOKING FORM SUBMISSION
    // ========================================

    bookingForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const match = matchInput.value;
        const stand = standInput.value;
        const quantity = Number(quantityInput.value);

        const name = nameInput.value.trim();
        const email = emailInput.value.trim();
        const phone = phoneInput.value.trim();

        if (!match || !stand || !name || !email || !phone) {
            showToast("Please complete all booking details.");
            return;
        }

        if (!Number.isInteger(quantity) || quantity < 1 || quantity > 10) {
            showToast("Please select between 1 and 10 tickets.");
            return;
        }

        if (!/^[0-9]{10}$/.test(phone)) {
            showToast("Enter a valid 10-digit phone number.");
            return;
        }

        const total = ticketPrices[stand] * quantity;

        // CREATE A NEW BOOKING ROW

        const bookingTable = document.getElementById("booking-records");

        const emptyRow = document.getElementById("empty-bookings");

        if (emptyRow) {
            emptyRow.remove();
        }

        const newRow = document.createElement("tr");

        const values = [
            name,
            match,
            stand,
            quantity,
            "₹" + total.toLocaleString("en-IN")
        ];

        values.forEach(function (value) {

            const cell = document.createElement("td");

            cell.textContent = value;

            newRow.appendChild(cell);

        });

        bookingTable.appendChild(newRow);

        // SUCCESS MESSAGE

        showToast("Booking completed successfully!");

        // RESET FORM

        bookingForm.reset();

        updateSummary();

    });


    // INITIAL SUMMARY

    updateSummary();

});
