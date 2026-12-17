const contactForm = document.querySelector(".contact-form");
const formMessage = document.querySelector(".form-message");

contactForm.addEventListener("submit", function(event) {
  event.preventDefault();

  formMessage.textContent = "Thank you! Your message has been received";

  contactForm.reset();
});