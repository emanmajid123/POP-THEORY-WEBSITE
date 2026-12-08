
const popup = document.getElementById("enquiryPopup");
const openPopup = document.querySelector(".choose-btn");
const closePopup = document.getElementById("closePopup");
const enquiryForm = document.getElementById("enquiryForm");

// OPEN POPUP
openPopup.addEventListener("click", function(event) {
    event.preventDefault();
    popup.classList.add("active");
});

// CLOSE POPUP
closePopup.addEventListener("click", function() {
    popup.classList.remove("active");
});

// CLOSE WHEN CLICKING OUTSIDE
popup.addEventListener("click", function(event) {
    if (event.target === popup) {
        popup.classList.remove("active");
    }
});

// FORM SUBMISSION
enquiryForm.addEventListener("submit", function(event) {
    event.preventDefault();

    document.getElementById("formMessage").textContent =
        "Thank you! Your enquiry has been received.";

    enquiryForm.reset();
});
