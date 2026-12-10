
(function () {
    emailjs.init({
        publicKey: "D8drUasoNw27ei0gI"
    });
})();

const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");
const submitButton = document.getElementById("submit-btn");

contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    submitButton.disabled = true;
    submitButton.textContent = "Sending...";
    formStatus.textContent = "Sending your message...";

    emailjs.sendForm(
        "service_yzn17ie",
        "template_0pcfq49",
        contactForm
    )
    .then(function () {
        formStatus.textContent = "Message sent successfully!";
        formStatus.style.color = "#22c55e";
        contactForm.reset();
    })
    .catch(function (error) {
        console.error("EmailJS Error:", error);
        formStatus.textContent =
            "Message could not be sent. Please try again.";
        formStatus.style.color = "#ef4444";
    })
    .finally(function () {
        submitButton.disabled = false;
        submitButton.textContent = "Send Message";
    });
});
