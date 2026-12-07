
function selectClass(element, className) {

  // Find all the class options
  const options = document.querySelectorAll(".class-option");

  // Remove the selection from every class
  options.forEach(option => {
    option.classList.remove("selected");
    option.querySelector("span").textContent = "○";
  });

  // Highlight the class that was clicked
  element.classList.add("selected");
  element.querySelector("span").textContent = "●";

  // Remember the chosen class
  console.log("Selected class:", className);
}

function selectTime(element) {

  const times = document.querySelectorAll(".time-option");

  times.forEach(time => {
    time.classList.remove("selected");
  });

  element.classList.add("selected");

}
function confirmBooking() {
  // Get the customer's details
  const name = document.getElementById("customer-name").value;
  const email = document.getElementById("customer-email").value;

  // Get the selected date
  const date = document.getElementById("booking-date").value;

  // Get the selected class
  const selectedClass = document.querySelector(".class-option.selected");

  // Get the selected time
  const selectedTime = document.querySelector(".time-option.selected");

  // Check that everything is filled in
  if (!selectedClass || !date || !selectedTime || !name || !email) {
    document.getElementById("booking-message").textContent =
      "Please complete all sections before confirming your booking.";
    return;
  }

  // Display the booking summary
  document.getElementById("booking-message").innerHTML =
    "Thank you, " + name + "! Your booking details are:<br><br>" +
    "Class: " + selectedClass.querySelector("h4").textContent + "<br>" +
    "Date: " + date + "<br>" +
    "Time: " + selectedTime.textContent + "<br>" +
    "Email: " + email;
}


function submitContact(event) {
    event.preventDefault();

    document.getElementById("contact-response").textContent =
        "Thank you for contacting HOT HAUS! Your message has been received.";

    document.querySelector(".contact-form").reset();
}
