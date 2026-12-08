var categoryButtons = document.querySelectorAll(".category button");

var watches = document.querySelectorAll(".price-item");

categoryButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        var category = button.innerText.toLowerCase();

        watches.forEach(function(watch) {

            var watchCategory = watch.children[2].innerText.toLowerCase();

            if (category == "all" || category == watchCategory) {

                watch.style.display = "grid";

            } else {

                watch.style.display = "none";

            }

        });

    });

});




var bookButtons = document.querySelectorAll(".service-card button");

bookButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        var service = button.parentElement.querySelector("h4").innerText;

        alert("Thank you! Your " + service + " booking request has been received.");

    });

});
