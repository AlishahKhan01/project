function toggleMenu(menuId) {
    let menu = document.getElementById(menuId);
    if (menu.classList.contains('show')) {
        menu.classList.remove('show');
    } else {
        document.querySelectorAll('.dropdown-list').forEach(list => {
            list.classList.remove('show');
        });
        menu.classList.add('show');
    }
}

window.onclick = function (event) {
    if (!event.target.matches('.dropdown-btn') && !event.target.closest('.custom-dropdown')) {
        let lists = document.querySelectorAll('.dropdown-list');
        lists.forEach(list => list.classList.remove('show'));
    }
};

function setActive(button) {
    let buttons = document.querySelectorAll('.filter-btn, .filter-btn-active');
    buttons.forEach(btn => {
        btn.classList.remove('filter-btn-active');
        btn.classList.add('filter-btn');
    });
    button.classList.remove('filter-btn');
    button.classList.add('filter-btn-active');

    let category = button.innerText.trim().toLowerCase();

    let sections = {
        'luxury': document.getElementById('luxury-section'),
        'vintage': document.getElementById('vintage-section'),
        'smart watches': document.getElementById('smart-section'),
        'fashion': document.getElementById('fashion-section'),
        'clocks': document.getElementById('clocks-section')
    };

    let countText = document.querySelector('.items-count');

    Object.values(sections).forEach(sec => { if (sec) sec.style.display = 'none'; });

    if (category === 'all') {
        Object.values(sections).forEach(sec => { if (sec) sec.style.display = 'block'; });
        countText.innerText = "36 items";
    }
    else if (sections[category]) {
        sections[category].style.display = 'block';
        countText.innerText = "6 items";
    }
    else {
        countText.innerText = "0 items";
    }
}

document.addEventListener("DOMContentLoaded", function () {
    // 1. Navbar main links (Home, Technology etc.) aur Dropdown toggle handling
    document.querySelectorAll('.nav-category').forEach(link => {
        link.addEventListener('click', function (e) {
            if (this.parentElement.classList.contains('dropdown-one') ||
                this.parentElement.classList.contains('dropdown-two')) {
                if(this.nextElementSibling && this.nextElementSibling.classList.contains('dropdown')) {
                    e.preventDefault(); 
                    e.stopPropagation();

                    const menu = this.parentElement.querySelector('.dropdown');
                    const isOpen = menu.classList.contains('show');
                    document.querySelectorAll('.dropdown').forEach(d => d.classList.remove('show'));
                    document.querySelectorAll('.nav-category').forEach(n => n.classList.remove('active'));
                    if (!isOpen) {
                        menu.classList.add('show');
                        this.classList.add('active');
                    }
                    return;
                }
            }
            document.querySelectorAll('.nav-category').forEach(n => n.classList.remove('active'));
            this.classList.add('active');
        });
    });

    // 2. Dropdown ke andar wali links (Luxury, Vintage etc.) ka active state
    // Yahan humne koi rok (preventDefault) nahi lagayi, browser link khud kholega.
    document.querySelectorAll('.dropdown a').forEach(link => {
        link.addEventListener('click', function (e) {
            document.querySelectorAll('.dropdown a').forEach(l => l.classList.remove('active-dropdown-item'));
            this.classList.add('active-dropdown-item');
            // Yahan href kaam karega
        });
    });

    // 3. Dropdown ke bahar click karne par dropdown band karna
    document.addEventListener('click', function (e) {
        if (!e.target.closest('.dropdown-one') && !e.target.closest('.dropdown-two')) {
            document.querySelectorAll('.dropdown').forEach(d => d.classList.remove('show'));
        }
    });

    // 4. URL se aayi hui category ko check karna (Aapka naya code yahan add kiya gaya hai)
    const urlParams = new URLSearchParams(window.location.search);
    const categoryParam = urlParams.get('category');

    if (categoryParam) {
        let cleanCategory = decodeURIComponent(categoryParam);
        setTimeout(() => {
            navFilter(cleanCategory);
        }, 100);
    }
});

function navFilter(categoryName) {
    let buttons = document.querySelectorAll('.filter-btn, .filter-btn-active');
    buttons.forEach(btn => {
        btn.classList.remove('filter-btn-active');
        btn.classList.add('filter-btn');
        if (btn.innerText.trim().toLowerCase() === categoryName.toLowerCase()) {
            btn.classList.remove('filter-btn');
            btn.classList.add('filter-btn-active');
        }
    });

    let sections = {
        'luxury': document.getElementById('luxury-section'),
        'vintage': document.getElementById('vintage-section'),
        'smart watches': document.getElementById('smart-section'),
        'fashion': document.getElementById('fashion-section'),
        'clocks': document.getElementById('clocks-section')
    };

    let countText = document.querySelector('.items-count');
    let catLower = categoryName.toLowerCase();

    Object.values(sections).forEach(sec => { if (sec) sec.style.display = 'none'; });

    if (catLower === 'all') {
        Object.values(sections).forEach(sec => { if (sec) sec.style.display = 'block'; });
        countText.innerText = "36 items"; 
    } 
    else if (sections[catLower]) {
        sections[catLower].style.display = 'block';
        countText.innerText = "6 items";
    }

    document.querySelectorAll('.dropdown').forEach(d => d.classList.remove('show'));
}

function filterCategory(categoryName) {
    let buttons = document.querySelectorAll('.filter-btn, .filter-btn-active');
    buttons.forEach(btn => {
        btn.classList.remove('filter-btn-active');
        btn.classList.add('filter-btn');
        if (btn.innerText.trim().toLowerCase() === categoryName) {
            btn.classList.remove('filter-btn');
            btn.classList.add('filter-btn-active');
        }
    });

    let sections = {
        'luxury': document.getElementById('luxury-section'),
        'vintage': document.getElementById('vintage-section'),
        'smart watches': document.getElementById('smart-section'),
        'fashion': document.getElementById('fashion-section'),
        'clocks': document.getElementById('clocks-section')
    };

    let countText = document.querySelector('.items-count');

    Object.values(sections).forEach(sec => { if (sec) sec.style.display = 'none'; });

    if (sections[categoryName]) {
        sections[categoryName].style.display = 'block';
        countText.innerText = "6 items";
    }
}

function setCurrency(clickedBtn) {
    let btns = document.querySelectorAll('.currency-btn');
    btns.forEach(btn => btn.classList.remove('active'));
    clickedBtn.classList.add('active');

    let currency = clickedBtn.innerText.trim().toUpperCase();
    
    let prices = document.querySelectorAll('.price');

    prices.forEach(price => {
        if (currency === 'PKR') {
            if (price.hasAttribute('data-pkr')) {
                price.innerText = price.getAttribute('data-pkr');
            }
        } else if (currency === 'USD') {
            if (price.hasAttribute('data-usd')) {
                price.innerText = price.getAttribute('data-usd');
            }
        }
    });
}

function filterCards(brandClass, brandName) {
    document.getElementById('brand-text').innerText = brandName;
    document.getElementById('brandMenu').classList.remove('show');

    let cards = document.querySelectorAll('.product-card');
    cards.forEach(card => {
        if (brandClass === 'all' || card.classList.contains(brandClass)) {  
            card.style.display = ''; 
        } else {
            card.style.display = 'none';
        }
    });
}

function sortCards(sortType, sortName) {
    document.getElementById('sortText').innerText = sortName;
    document.getElementById('sortMenu').classList.remove('show');
    let rows = document.querySelectorAll('.category-section .row');
    
    rows.forEach(row => {
        let cards = Array.from(row.querySelectorAll('.product-card')).filter(card => card.style.display !== 'none');
        let allCards = Array.from(row.querySelectorAll('.product-card')); 
        
        if (cards.length === 0) return;
        cards.sort((a, b) => {
            if (sortType === 'a-to-z') {
                let nameA = a.querySelector('.model-name').innerText.trim().toLowerCase();
                let nameB = b.querySelector('.model-name').innerText.trim().toLowerCase();
                return nameA.localeCompare(nameB);
            } 
            else if (sortType === 'high-to-low' || sortType === 'low-to-high') {
                let priceA = a.querySelector('.price').getAttribute('data-usd') || "0";
                let priceB = b.querySelector('.price').getAttribute('data-usd') || "0";
                let valA = parseFloat(priceA.replace(/[^0-9.]/g, '')) || 0;
                let valB = parseFloat(priceB.replace(/[^0-9.]/g, '')) || 0;
                
                if (sortType === 'high-to-low') {
                    return valB - valA;
                } else {
                    return valA - valB; 
                }
            }
            else {
                return 0; 
            }
        });
        row.innerHTML = '';
        if (sortType === 'default') {
            allCards.forEach(card => {
                row.appendChild(card.closest('.col-12')); 
            });
        } else {
            cards.forEach(card => {
                row.appendChild(card.closest('.col-12'));
            });
            allCards.forEach(card => {
                if(card.style.display === 'none') {
                    row.appendChild(card.closest('.col-12'));
                }
            });
        }
    });
}

document.addEventListener("DOMContentLoaded", function() {
    AOS.init({
        duration: 900,          
        once: true,           
        offset: 80,            
        easing: 'ease-out-cubic', 
        delay: 50              
    });
});