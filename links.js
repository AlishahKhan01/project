document.addEventListener('DOMContentLoaded', function () {
    var pages = {
        'HOME': 'index.html', 'PRODUCTS': 'products.html', 'TECHNOLOGY': 'tech.html',
        'PRICE LIST': 'price.html', 'GALLERY': 'gallery.html', 'STORE LOCATOR': 'StoreLocator.html',
        'SUPPORT': 'support.html', 'ABOUT US': 'about.html', 'CONTACT US': 'contact.html'
    };
    var cats = {
        'All Products': 'All', 'Luxury': 'Luxury', 'Vintage': 'Vintage',
        'Smart': 'Smart%20Watches', 'Fashion': 'Fashion', 'Clocks': 'Clocks'
    };
    var support = {
        'Services': 'support.html#services-section',
        'Book AND Repair': 'support.html#book-section',
        'FAQs': 'support.html#faq-section'
    };
    var footer = {
        'Home': 'index.html', 'Products': 'products.html', 'Technology': 'tech.html',
        'Gallery': 'gallery.html', 'Price List': 'price.html', 'About Us': 'about.html'
    };
    function text(a) { return a.textContent.replace('▾', '').replace(/\s+/g, ' ').trim(); }
    var here = location.pathname.split('/').pop() || 'index.html';

    document.querySelectorAll('.nav-menu a').forEach(function (a) {
        var t = text(a);
        a.removeAttribute('onclick');
        if (a.closest('.dropdown-one .dropdown') && cats[t]) {
            a.setAttribute('href', 'products.html?category=' + cats[t]);
        } else if (a.closest('.dropdown-two .dropdown') && support[t]) {
            a.setAttribute('href', support[t]);
        } else if (a.classList.contains('nav-category') && pages[t.toUpperCase()]) {
            a.setAttribute('href', pages[t.toUpperCase()]);
        }
    });

    document.querySelectorAll('.nav-category').forEach(function (a) {
        a.classList.toggle('active', a.getAttribute('href') === here);
    });

    document.querySelectorAll('.footer-links a').forEach(function (a) {
        var t = text(a);
        if (footer[t]) a.setAttribute('href', footer[t]);
    });

    var desktop = window.matchMedia('(hover: hover) and (min-width: 992px)');
    document.querySelectorAll('.dropdown-one > .nav-category, .dropdown-two > .nav-category').forEach(function (a) {
        a.addEventListener('click', function (e) {
            if (desktop.matches) return;
            e.preventDefault();
            var menu = a.parentElement.querySelector('.dropdown');
            var open = menu.classList.contains('show');
            document.querySelectorAll('.nav-menu .dropdown.show').forEach(function (d) { d.classList.remove('show'); });
            if (!open) menu.classList.add('show');
        });
    });
});