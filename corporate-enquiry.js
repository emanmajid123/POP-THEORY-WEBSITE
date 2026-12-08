
const enquiryForm = document.getElementById("corporateEnquiryForm");
const enquiryMessage = document.getElementById("enquiryMessage");

enquiryForm.addEventListener("submit", function(event) {

    event.preventDefault();

    enquiryMessage.textContent = "Thank you! Your enquiry has been received.";
    enquiryMessage.style.color = "#788C75";

    enquiryForm.reset();

});
