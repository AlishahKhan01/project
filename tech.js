function openTechTab(evt, tabName) {
    let tabContents = document.getElementsByClassName("tech-tab-content");
    for (let i = 0; i < tabContents.length; i++) {
        tabContents[i].style.display = "none";
    }

    let tabBtns = document.getElementsByClassName("tech-tab-btn");
    for (let i = 0; i < tabBtns.length; i++) {
        tabBtns[i].classList.remove("active");
    }

    let targetContent = document.getElementById(tabName);
    if (targetContent) {
        targetContent.style.display = "block";
    }

    evt.currentTarget.classList.add("active");
    
    let contentBox = document.querySelector('.tech-content-box');
    if (contentBox) {
        contentBox.classList.remove('animate-box');
        void contentBox.offsetWidth;
        contentBox.classList.add('animate-box');
    }
}


// window.addEventListener('load', function() {
//     AOS.init({
//         duration: 1000,
//         once: true,
//         offset: 120,
//         easing: 'ease-out-cubic'
//     });
    
//     setTimeout(function() {
//         AOS.refreshHard();
//     }, 200); 
// });

document.addEventListener("DOMContentLoaded", function () {
    const dropdownLinks = document.querySelectorAll('.dropdown-two .dropdown a');

    dropdownLinks.forEach(link => {
        link.addEventListener('click', function (e) {
            let targetId = this.getAttribute('href');
            if (targetId && targetId.startsWith('#')) {
                e.preventDefault(); 
                let targetSection = document.querySelector(targetId);
                if (targetSection) {
                    targetSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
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
        duration: 1200,    
        once: true,     
        offset: 200,        
        easing: 'ease-out-cubic',
        delay: 100
    });
    setTimeout(function() {
        AOS.refreshHard();
    }, 300); 
});
