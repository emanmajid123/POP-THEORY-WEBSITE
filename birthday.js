
// BIRTHDAY PACKAGE SELECTION

const birthdayPackageButtons = document.querySelectorAll(".birthday-package-btn[data-package]");
const birthdayPackageSelect = document.getElementById("birthdayPackage");

const birthdayPackagePrices = {
    "Basic Bash": 35000,
    "Party Perfect": 65000,
    "Grand Celebration": 100000
};

// ADDITIONAL SERVICES PRICES

const birthdayServicePrices = {
    "Photography": 15000,
    "Birthday Cake": 8000,
    "Catering": 1000,
    "Entertainment": 12000
};

// TOTAL CALCULATOR

const birthdayGuests = document.getElementById("birthdayGuests");
const birthdayTotal = document.getElementById("birthdayTotal");

function calculateBirthdayTotal() {
    let total = birthdayPackagePrices[birthdayPackageSelect.value] || 0;

    const selectedExtras = document.querySelectorAll('input[name="birthdayBookingExtras"]:checked');

    selectedExtras.forEach(function(extra) {
        let price = birthdayServicePrices[extra.value] || 0;

        if (extra.value === "Catering") {
            price = price * (Number(birthdayGuests.value) || 0);
        }

        total += price;
    });

    birthdayTotal.textContent = "Rs. " + total.toLocaleString("en-PK");
}

// PACKAGE BUTTONS

birthdayPackageButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        birthdayPackageSelect.value = button.dataset.package;
        calculateBirthdayTotal();
    });
});

// PACKAGE DROPDOWN

birthdayPackageSelect.addEventListener("change", calculateBirthdayTotal);

// GUEST COUNT

birthdayGuests.addEventListener("input", calculateBirthdayTotal);

// SYNC ADDITIONAL SERVICES

const serviceCheckboxes = document.querySelectorAll('input[name="birthdayExtras"]');
const bookingCheckboxes = document.querySelectorAll('input[name="birthdayBookingExtras"]');

serviceCheckboxes.forEach(function(service) {
    service.addEventListener("change", function() {
        bookingCheckboxes.forEach(function(booking) {
            if (booking.value === service.value) {
                booking.checked = service.checked;
            }
        });

        calculateBirthdayTotal();
    });
});

bookingCheckboxes.forEach(function(booking) {
    booking.addEventListener("change", function() {
        serviceCheckboxes.forEach(function(service) {
            if (service.value === booking.value) {
                service.checked = booking.checked;
            }
        });

        calculateBirthdayTotal();
    });
});

// BOOKING FORM

const birthdayForm = document.getElementById("birthdayBookingForm");
const birthdayBookingMessage = document.getElementById("birthdayBookingMessage");

birthdayForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("birthdayName").value;

    birthdayBookingMessage.textContent =
        "Thank you, " + name + "! Your birthday booking request has been received.";

    birthdayForm.reset();
    calculateBirthdayTotal();
});

// INITIAL TOTAL

calculateBirthdayTotal();
