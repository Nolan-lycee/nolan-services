
/* =====================================================
   NOLAN SERVICES — BOUTON RETOUR EN HAUT
===================================================== */

const boutonRetour = document.querySelector(".retour-haut");

if (boutonRetour) {

    window.addEventListener("scroll", function () {

        if (window.scrollY > 400) {
            boutonRetour.classList.add("visible");
        } else {
            boutonRetour.classList.remove("visible");
        }

    });

}


/* =====================================================
   NOLAN SERVICES — ANIMATIONS D'APPARITION
===================================================== */

document.addEventListener("DOMContentLoaded", () => {

    const elements = document.querySelectorAll(".apparition");

    const observateur = new IntersectionObserver((entrees, observer) => {

        entrees.forEach((entree) => {

            if (entree.isIntersecting) {
                entree.target.classList.add("visible");
                observer.unobserve(entree.target);
            }

        });

    }, {
        threshold: 0.15
    });

    elements.forEach((element) => {
        observateur.observe(element);
    });

});
