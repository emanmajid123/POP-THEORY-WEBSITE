
// PACKAGE SELECTION

const packageButtons = document.querySelectorAll(".package-btn[data-package]");
const packageSelect = document.getElementById("selectedPackage");

const packagePrices = {
    Essential: 150000,
    Signature: 250000,
    Luxury: 450000
};
// THEME AND EVENT SELECTION

const urlParams = new URLSearchParams(window.location.search);

const selectedTheme = document.getElementById("selectedTheme");
const eventType = document.getElementById("eventType");

if (selectedTheme && eventType) {
    selectedTheme.value = urlParams.get("theme") || "";
    eventType.value = urlParams.get("event") || "";
}

packageButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        packageSelect.value = button.dataset.package;
        calculateTotal();
    });
});


// ADDITIONAL SERVICES SELECTION

const serviceCheckboxes = document.querySelectorAll(
    '.service-card input[name="extras"]'
);

const bookingExtras = document.querySelectorAll(
    'input[name="bookingExtras"]'
);

const servicePrices = {
    Photography: 25000,
    "Wedding Catering": 1500,
    "Floral Decoration": 20000,
    "DJ & Sound": 15000
};


// SYNC SERVICE CHECKBOXES

serviceCheckboxes.forEach(function(service) {
    service.addEventListener("change", function() {
        bookingExtras.forEach(function(extra) {
            if (extra.value === service.value) {
                extra.checked = service.checked;
            }
        });

        calculateTotal();
    });
});

bookingExtras.forEach(function(extra) {
    extra.addEventListener("change", function() {
        serviceCheckboxes.forEach(function(service) {
            if (service.value === extra.value) {
                service.checked = extra.checked;
            }
        });

        calculateTotal();
    });
});


// LIVE PRICE CALCULATOR

const guestsInput = document.getElementById("guests");
const totalPrice = document.getElementById("totalPrice");

function calculateTotal() {

    let total = packagePrices[packageSelect.value] || 0;

    bookingExtras.forEach(function(extra) {

        if (extra.checked) {

            if (extra.value === "Wedding Catering") {
                const guests = Number(guestsInput.value) || 0;
                total += servicePrices[extra.value] * guests;
            } else {
                total += servicePrices[extra.value];
            }

        }

    });

    totalPrice.textContent = "Rs. " + total.toLocaleString("en-PK");
}


// UPDATE TOTAL WHEN PACKAGE OR GUEST COUNT CHANGES

packageSelect.addEventListener("change", calculateTotal);
guestsInput.addEventListener("input", calculateTotal);


// INITIAL TOTAL

calculateTotal();


// BOOKING FORM SUBMISSION

const bookingForm = document.getElementById("weddingBookingForm");
const bookingMessage = document.getElementById("bookingMessage");

bookingForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const customerName = document.getElementById("customerName").value;
    const selectedPackage = packageSelect.value;

    bookingMessage.textContent =
        "Thank you, " + customerName +
        "! Your " + selectedPackage +
        " wedding booking request has been received for review.";

    bookingForm.reset();

    serviceCheckboxes.forEach(function(service) {
        service.checked = false;
    });

    calculateTotal();

});
