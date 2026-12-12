
document.addEventListener("DOMContentLoaded", function () {

    // =====================================
    // BOOKING ELEMENTS
    // =====================================

    const bookingDate = document.getElementById("bookingDate");

    const guestCount = document.getElementById("guestCount");

    const summaryDate = document.getElementById("summaryDate");
    const summaryTime = document.getElementById("summaryTime");
    const summaryGuests = document.getElementById("summaryGuests");
    const summaryDuration = document.getElementById("summaryDuration");
    const summaryTable = document.getElementById("summaryTable");

    // Time buttons only (duration buttons share the look, not the behaviour)
    const timeOptions = document.querySelectorAll(".time-option:not(.duration-option)");

    const durationOptions = document.querySelectorAll(".duration-option");

    const tableOptions = document.querySelectorAll(
        ".table-option.available"
    );

    let guests = 2;
    let selectedTime = "7:00 PM";
    let selectedDuration = "1 hr";
    let selectedTable = "";

    const today = new Date();

    const localToday = [
        today.getFullYear(),
        String(today.getMonth() + 1).padStart(2, "0"),
        String(today.getDate()).padStart(2, "0")
    ].join("-");

    bookingDate.min = localToday;

    bookingDate.value = localToday;


    // =====================================
    // FORMAT DATE
    // =====================================

    function formatDate(dateString) {

        if (!dateString) {
            return "Select a date";
        }

        const date = new Date(dateString + "T12:00:00");

        return date.toLocaleDateString("en-US", {
            weekday: "short",
            year: "numeric",
            month: "short",
            day: "numeric"
        });

    }


    // =====================================
    // UPDATE BOOKING SUMMARY
    // =====================================

    function updateSummary() {

        summaryDate.textContent = formatDate(bookingDate.value);

        summaryTime.textContent = selectedTime;

        summaryGuests.textContent =
            guests + (guests === 1 ? " Person" : " People");

        summaryDuration.textContent = selectedDuration;

        summaryTable.textContent =
            selectedTable || "Not selected";

        guestCount.textContent = guests;

    }


    // =====================================
    // DATE SELECTION
    // =====================================

    bookingDate.addEventListener("change", function () {

        if (bookingDate.value < localToday) {

            bookingDate.value = localToday;

        }

        updateSummary();

    });


    // =====================================
    // TIME SELECTION
    // =====================================

    timeOptions.forEach(button => {

        button.addEventListener("click", function () {

            timeOptions.forEach(item => {
                item.classList.remove("active");
            });

            this.classList.add("active");

            selectedTime = this.dataset.time;

            updateSummary();

        });

    });


    // =====================================
    // DURATION SELECTION
    // =====================================

    durationOptions.forEach(button => {

        button.addEventListener("click", function () {

            durationOptions.forEach(item => {
                item.classList.remove("active");
                item.setAttribute("aria-checked", "false");
            });

            this.classList.add("active");
            this.setAttribute("aria-checked", "true");

            selectedDuration = this.dataset.duration;

            updateSummary();

        });

    });


    // =====================================
    // GUEST COUNTER
    // =====================================

    const increaseGuests = document.getElementById("increaseGuests");
    const decreaseGuests = document.getElementById("decreaseGuests");

    increaseGuests.addEventListener("click", function () {

        if (guests < 12) {

            guests++;

            // Reconsider table selection if capacity is exceeded
            validateSelectedTable();

            updateSummary();

        }

    });


    decreaseGuests.addEventListener("click", function () {

        if (guests > 1) {

            guests--;

            validateSelectedTable();

            updateSummary();

        }

    });


    // =====================================
    // TABLE SELECTION
    // =====================================

    function validateSelectedTable() {

        if (!selectedTable) return;

        const selectedButton = document.querySelector(
            `.table-option.available[data-table="${selectedTable}"]`
        );

        if (selectedButton) {

            const capacity = Number(selectedButton.dataset.capacity);

            if (guests > capacity) {

                selectedButton.classList.remove("selected");

                selectedTable = "";

                summaryTable.textContent = "Not selected";

            }

        }

    }


    tableOptions.forEach(button => {

        button.addEventListener("click", function () {

            const capacity = Number(this.dataset.capacity);

            if (guests > capacity) {

                formMessage.textContent = "This table cannot seat " + guests + " guests. Please choose a larger table.";
                formMessage.style.color = "#E9A45D";

                return;

            }

            tableOptions.forEach(item => {
                item.classList.remove("selected");
            });

            this.classList.add("selected");

            selectedTable = this.dataset.table;

            updateSummary();

            // Update step indicators
            updateSteps(2);

        });

    });


    // =====================================
    // STEP INDICATORS
    // =====================================

    const steps = document.querySelectorAll(".booking-step");

    function updateSteps(currentStep) {

        steps.forEach(step => {

            const number = Number(step.dataset.step);

            step.classList.remove("active", "completed");

            if (number < currentStep) {

                step.classList.add("completed");

            } else if (number === currentStep) {

                step.classList.add("active");

            }

        });

    }


    // =====================================
    // FORM SUBMISSION
    // =====================================

    const reservationForm = document.getElementById("reservationForm");

    const formMessage = document.getElementById("formMessage");

    const reservationPopup = document.getElementById("reservationPopup");

    const popupDetails = document.getElementById("popupDetails");

    const closePopup = document.getElementById("closePopup");


    reservationForm.addEventListener("submit", function (event) {

        event.preventDefault();

        // Validate required booking details

        if (!bookingDate.value) {

            formMessage.textContent = "Please select your reservation date.";

            formMessage.style.color = "#E9A45D";

            bookingDate.focus();

            return;

        }

        if (bookingDate.value < localToday) {

            formMessage.textContent = "Please choose a future date.";

            formMessage.style.color = "#E9A45D";

            return;

        }

        if (!selectedTable) {

            formMessage.textContent = "Please select an available table first.";

            formMessage.style.color = "#E9A45D";

            document.querySelector(".availability-area").scrollIntoView({
                behavior: "smooth",
                block: "center"
            });

            updateSteps(2);

            return;

        }


        const name = document.getElementById("customerName").value.trim();

        const email = document.getElementById("customerEmail").value.trim();

        const phone = document.getElementById("customerPhone").value.trim();

        const specialRequest = document.getElementById("specialRequest").value.trim();


        if (!name || !email || !phone) {

            formMessage.textContent = "Please complete all required fields.";

            formMessage.style.color = "#E9A45D";

            return;

        }


        // Final step

        updateSteps(3);


        // Confirmation details

        popupDetails.innerHTML = `
            <strong>Name:</strong> ${escapeHTML(name)}<br>
            <strong>Date:</strong> ${escapeHTML(formatDate(bookingDate.value))}<br>
            <strong>Time:</strong> ${escapeHTML(selectedTime)}<br>
            <strong>Guests:</strong> ${guests}<br>
            <strong>Duration:</strong> ${escapeHTML(selectedDuration)}<br>
            <strong>Table:</strong> ${escapeHTML(selectedTable)}
        `;


        // Show popup

        reservationPopup.classList.add("show");

        document.body.style.overflow = "hidden";


        // Demo confirmation only.
        // No booking data is sent to a server.

        console.log("Demo Reservation:", {
            name,
            email,
            phone,
            date: bookingDate.value,
            time: selectedTime,
            guests,
            duration: selectedDuration,
            table: selectedTable,
            specialRequest
        });

    });


    // =====================================
    // ESCAPE USER TEXT
    // =====================================

    function escapeHTML(value) {

        return String(value).replace(/[&<>"']/g, function (char) {

            return {
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#039;"
            }[char];

        });

    }


    // =====================================
    // CLOSE POPUP
    // =====================================

    function closeReservationPopup() {

        reservationPopup.classList.remove("show");

        document.body.style.overflow = "";

    }

    closePopup.addEventListener("click", function () {

        closeReservationPopup();

    });

    reservationPopup.addEventListener("click", function (event) {

        if (event.target === reservationPopup) {

            closeReservationPopup();

        }

    });


    // =====================================
    // INITIALIZE
    // =====================================

    updateSummary();

});
