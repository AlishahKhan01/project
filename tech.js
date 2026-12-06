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
