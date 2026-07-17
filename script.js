// =============================
// Mobile Menu
// =============================

const menuBtn = document.getElementById("menu-btn");
const nav = document.getElementById("navbar");

menuBtn.addEventListener("click", () => {
    nav.classList.toggle("active");

    if(nav.classList.contains("active")){
        menuBtn.innerHTML = '<i class="fas fa-times"></i>';
    }else{
        menuBtn.innerHTML = '<i class="fas fa-bars"></i>';
    }
});

// =============================
// Sticky Header
// =============================

window.addEventListener("scroll", () => {

    const header = document.getElementById("header");

    if(window.scrollY > 80){
        header.style.background = "#111";
        header.style.boxShadow = "0 10px 20px rgba(0,0,0,.3)";
    }else{
        header.style.background = "rgba(0,0,0,.4)";
        header.style.boxShadow = "none";
    }

});

// =============================
// Close Menu After Clicking Link
// =============================

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        nav.classList.remove("active");

        menuBtn.innerHTML =
        '<i class="fas fa-bars"></i>';

    });

});

// =============================
// Scroll Animation
// =============================

const sections = document.querySelectorAll("section");

window.addEventListener("scroll", () => {

    sections.forEach(section => {

        const top = section.getBoundingClientRect().top;

        if(top < window.innerHeight - 100){

            section.style.opacity = "1";
            section.style.transform = "translateY(0)";

        }

    });

});

sections.forEach(section => {

    section.style.opacity = "0";
    section.style.transform = "translateY(60px)";
    section.style.transition = "all .8s ease";

});