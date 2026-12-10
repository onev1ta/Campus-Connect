const detailsButton = document.querySelector("#details-button");
const details = document.querySelector("#details");

const interestForm = document.querySelector("#interest-form");
const nameInput = document.querySelector("#student-name");
const emailInput = document.querySelector("#email");
const eventSelect = document.querySelector("#event");
const message = document.querySelector("#message");

detailsButton.addEventListener("click", function() {
    if (details.hidden) {
        details.hidden = false;
        detailsButton.textContent = "Hide event details";
    } else {
        details.hidden = true;
        detailsButton.textContent = "Show event details";
    }
});

interestForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const selectedEvent = eventSelect.value;

    if (name === "" || email === "" || selectedEvent === "") {
        message.textContent = "Please enter your name, email, and choose an event.";
    } else if (!emailInput.validity.valid) {
        message.textContent = "Please enter a valid email address.";
    } else {
        message.textContent = "Thanks, " + name + "! You expressed interest in " + selectedEvent + ".";
    }
});