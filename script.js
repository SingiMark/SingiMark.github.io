
// CONTACT FORM FUNCTIONALITY

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("visitorName").value;
        const email = document.getElementById("visitorEmail").value;
        const subject = document.getElementById("visitorSubject").value;
        const message = document.getElementById("visitorMessage").value;

        const recipient = "Singimark53@gmail.com";

        const body =
            "Name: " + name + "\n" +
            "Email: " + email + "\n\n" +
            "Message:\n" + message;

        const mailLink =
            "mailto:" + recipient +
            "?subject=" + encodeURIComponent(subject) +
            "&body=" + encodeURIComponent(body);

        window.location.href = mailLink;

        document.getElementById("formStatus").textContent =
            "Your email application should open with your message prepared.";
    });

}
