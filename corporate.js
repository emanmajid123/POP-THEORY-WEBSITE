
// SMOOTH SCROLL FOR NAVIGATION

document.querySelectorAll('a[href^="#"]').forEach(function(link) {

    link.addEventListener("click", function(event) {

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {
            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth"
            });
        }

    });

});


// HERO IMAGE LOAD CHECK

const heroImage = document.querySelector(".hero-visual img");

heroImage.addEventListener("error", function() {
    console.log("Corporate hero image could not be loaded.");
});
