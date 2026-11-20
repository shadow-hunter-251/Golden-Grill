
document.addEventListener("DOMContentLoaded", function () {

    // =====================================
    // CONTACT FORM
    // =====================================

    const contactForm = document.getElementById("contactForm");

    const contactStatus = document.getElementById("contactStatus");

    if (contactForm) {

        contactForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const name = document.getElementById("contactName").value.trim();

            const email = document.getElementById("contactEmail").value.trim();

            const subject = document.getElementById("contactSubject").value.trim();

            const message = document.getElementById("contactMessage").value.trim();


            // VALIDATION

            if (name.length < 2) {

                showMessage("Please enter your full name.", "error");

                return;

            }

            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!emailPattern.test(email)) {

                showMessage("Please enter a valid email address.", "error");

                return;

            }

            if (message.length < 10) {

                showMessage("Your message must contain at least 10 characters.", "error");

                return;

            }


            // PREPARE EMAIL

            const recipient = "hello@thegoldengrill.com";

            const emailSubject = subject
                ? subject
                : "New Contact Message - The Golden Grill";

            const emailBody = `
Hello The Golden Grill Team,

Name: ${name}

Email: ${email}

Subject: ${subject || "General Inquiry"}

Message:
${message}

Thank you.
            `;


            const mailtoLink =
                "mailto:" + recipient +
                "?subject=" + encodeURIComponent(emailSubject) +
                "&body=" + encodeURIComponent(emailBody);


            showMessage(
                "Opening your email application to send the message...",
                "success"
            );

            // OPEN EMAIL APPLICATION

            window.location.href = mailtoLink;

        });

    }


    // =====================================
    // STATUS MESSAGE
    // =====================================

    function showMessage(message, type) {

        contactStatus.textContent = message;

        if (type === "success") {

            contactStatus.style.color = "#E8BD76";

        } else {

            contactStatus.style.color = "#E78A70";

        }

    }

});
