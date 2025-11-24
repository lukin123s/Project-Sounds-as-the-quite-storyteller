let navScroll = document.querySelector(".navScroll");
let container = document.querySelector(".container");
let aElements = document.getElementsByClassName("name");

let observer = new IntersectionObserver(function(entries){
    entries.forEach(function(entry){
        if(entry.isIntersecting){
            navScroll.classList.add("transparent");
            for (let i = 0; i < aElements.length; i++) {
                aElements[i].classList.add("transparentName");
            }
        } else {
            navScroll.classList.remove("transparent");
            for (let i = 0; i < aElements.length; i++) {
                aElements[i].classList.remove("transparentName");
            }
        }
    });
}, { threshold: 0.15 });

observer.observe(container);

let container2 = document.querySelector(".container");
let subMenu = document.getElementsByClassName("subMenu");

let observer2 = new IntersectionObserver(function(entries){
    entries.forEach(function(entry){
        if(entry.isIntersecting){
            for (let i = 0; i < subMenu.length; i++) {
                subMenu[i].classList.add("transparent2");
            }
        } else {
            for (let i = 0; i < subMenu.length; i++) {
                subMenu[i].classList.remove("transparent2");
            }
        }
    });
}, { threshold: 0.2 });

observer2.observe(container2);

let position = document.getElementById("up");
let position2 = document.getElementById("down");

position.addEventListener("click", function() {
    let start = window.scrollY;
    let end = position2.offsetTop;
    let distance = end - start;
    let duration = 700;
    let startTime = null;

    function animateScroll(currentTime) {
        if (!startTime) startTime = currentTime;
        let timeElapsed = currentTime - startTime;
        let progress = Math.min(timeElapsed / duration, 1);
        window.scrollTo(0, start + distance * progress);
        if (progress < 1) {
            requestAnimationFrame(animateScroll);
        }
    }

    requestAnimationFrame(animateScroll);
});

