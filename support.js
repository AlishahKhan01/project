document.addEventListener("DOMContentLoaded", function () {
    const dropdownLinks = document.querySelectorAll('.dropdown-two .dropdown a');

    dropdownLinks.forEach(link => {
        link.addEventListener('click', function (e) {
            
            let targetId = this.getAttribute('href');

            if (targetId && targetId.startsWith('#')) {
                e.preventDefault(); 

                let targetSection = document.querySelector(targetId);

                if (targetSection) {
                    targetSection.scrollIntoView({ 
                        behavior: 'smooth', 
                        block: 'start' 
                    });
                    
                    document.querySelectorAll('.dropdown').forEach(d => d.classList.remove('show'));
                    
                    document.querySelectorAll('.nav-category').forEach(n => n.classList.remove('active'));
                    document.querySelector('.dropdown-two .nav-category').classList.add('active');
                }
            }
        });
    });

});

window.addEventListener('load', function() {
    AOS.init({
        duration: 1000,
        once: true,
        offset: 120,
        easing: 'ease-out-cubic'
    });
    
    setTimeout(function() {
        AOS.refreshHard();
    }, 200); 
});