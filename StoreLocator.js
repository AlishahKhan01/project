document.addEventListener("DOMContentLoaded", function () {
    const searchInput = document.getElementById("store-search");
    const cards = document.querySelectorAll(".store-card");
    const mapFrame = document.getElementById("map-frame");

    const mapUrls = {
        "karachi": "https://www.openstreetmap.org/export/embed.html?bbox=66.8%2C24.7%2C67.2%2C25.0&layer=mapnik",
        "lahore": "https://www.openstreetmap.org/export/embed.html?bbox=74.2%2C31.4%2C74.5%2C31.6&layer=mapnik",
        "islamabad": "https://www.openstreetmap.org/export/embed.html?bbox=72.9%2C33.6%2C73.2%2C33.8&layer=mapnik",
        "faisalabad": "https://www.openstreetmap.org/export/embed.html?bbox=73.0%2C31.3%2C73.2%2C31.5&layer=mapnik"
    };

    searchInput.addEventListener("keyup", function () {
        let searchValue = searchInput.value.toLowerCase().trim();
        let firstMatch = null;

        cards.forEach(card => {
            let cityName = card.getAttribute("data-city");
            if (searchValue === "" || cityName.includes(searchValue)) {
                card.style.display = "block";
                if (!firstMatch) firstMatch = cityName; 
            } else {
                card.style.display = "none";
            }
        });

        if (searchValue === "") {
            mapFrame.src = mapUrls["karachi"];
        } else if (firstMatch && mapUrls[firstMatch]) {
            mapFrame.src = mapUrls[firstMatch];
        }
    });
});

function changeMap(city) {
    city = city.toLowerCase();
    const coords = {
        karachi: { bbox: '66.8,24.7,67.2,25.0' },
        lahore: { bbox: '74.2,31.4,74.5,31.6' },
        islamabad: { bbox: '72.9,33.6,73.2,33.8' },
        faisalabad: { bbox: '73.0,31.3,73.2,31.5' }
    };
    const c = coords[city];
    if (c) {
        document.getElementById('map-frame').src =
            `https://www.openstreetmap.org/export/embed.html?bbox=${c.bbox}&layer=mapnik`;
    }
}

window.addEventListener('load', function () {
    AOS.init({
        duration: 800,
        once: false,
        offset: 20,
        easing: 'ease-out-cubic',
        startEvent: 'DOMContentLoaded'
    });


    setTimeout(function () {
        AOS.refresh();
    }, 1000);
});