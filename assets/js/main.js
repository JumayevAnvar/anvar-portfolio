/*===== MENU SHOW =====*/ 
const showMenu = (toggleId, navId) =>{
    const toggle = document.getElementById(toggleId),
    nav = document.getElementById(navId)

    if(toggle && nav){
        toggle.addEventListener('click', ()=>{
            nav.classList.toggle('show')
        })
    }
}
showMenu('nav-toggle','nav-menu')

/*==================== REMOVE MENU MOBILE ====================*/
const navLink = document.querySelectorAll('.nav__link')

function linkAction(){
    const navMenu = document.getElementById('nav-menu')
    // When we click on each nav__link, we remove the show-menu class
    navMenu.classList.remove('show')
}
navLink.forEach(n => n.addEventListener('click', linkAction))

/*==================== SCROLL SECTIONS ACTIVE LINK ====================*/
const sections = document.querySelectorAll('section[id]');

const scrollActive = () => {
    const scrollDown = window.scrollY;

    sections.forEach(current => {
        const sectionHeight = current.offsetHeight;
        const sectionTop = current.offsetTop - 58;
        const sectionId = current.getAttribute('id');

        const sectionsClass = document.querySelector(
            '.nav__menu a[href="#' + sectionId + '"]'
        );

        if (!sectionsClass) return;

        if (scrollDown > sectionTop && scrollDown <= sectionTop + sectionHeight) {
            sectionsClass.classList.add('active-link');
        } else {
            sectionsClass.classList.remove('active-link');
        }
    });
};

window.addEventListener('scroll', scrollActive);

/*===== SCROLL REVEAL ANIMATION =====*/
const sr = ScrollReveal({
    origin: 'top',
    distance: '60px',
    duration: 2000,
    delay: 200,
//     reset: true
});

sr.reveal('.home__data, .about__img, .skills__subtitle, .skills__text',{}); 
sr.reveal('.home__img, .about__subtitle, .about__text, .skills__img',{delay: 400}); 
sr.reveal('.home__social-icon',{ interval: 200}); 
sr.reveal('.skills__data, .work__img, .contact__input',{interval: 200}); 
/*===== DARK / LIGHT THEME =====*/
document.addEventListener("DOMContentLoaded", () => {

    const themeButton = document.getElementById("theme-button");

    if (!themeButton) return;

    themeButton.addEventListener("click", () => {
        document.body.classList.toggle("dark-theme");
    });

});
/*===== EMAILJS =====*/

emailjs.init("I0qQepGiHEwXxvag4");

const contactForm = document.getElementById("contact-form");

if (contactForm) {
    contactForm.addEventListener("submit", function(e) {

        e.preventDefault();

        emailjs.sendForm(
            "service_wkk413b",
            "template_r7mu4db",
            this
        )
        .then(() => {
            alert("Xabaringiz muvaffaqiyatli yuborildi!");
            this.reset();
        })
        .catch((error) => {
            alert("Xatolik yuz berdi!");
            console.log(error);
        });

    });
}

