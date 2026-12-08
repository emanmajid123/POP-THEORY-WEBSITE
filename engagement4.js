const chooseBtn = document.querySelector(".choose-btn");
const popup = document.getElementById("enquiryPopup");
const closeBtn = document.getElementById("closePopup");

chooseBtn.addEventListener("click", function(event) {
    event.preventDefault();
    popup.classList.add("active");
});

closeBtn.addEventListener("click", function() {
    popup.classList.remove("active");
});

popup.addEventListener("click", function(event) {
    if (event.target === popup) {
        popup.classList.remove("active");
    }
});

const enquiryForm = document.getElementById("enquiryForm");
const formMessage = document.getElementById("formMessage");

enquiryForm.addEventListener("submit", function(event) {
    event.preventDefault();

    formMessage.textContent = "Thank you! Your enquiry has been received.";
    formMessage.style.color = "#8B6A55";

    enquiryForm.reset();
});
