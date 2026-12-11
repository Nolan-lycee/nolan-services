
// Récupération de toutes les catégories
const categories = document.querySelectorAll(".categorie-tarif");

// Ouverture et fermeture des catégories
categories.forEach((categorie) => {

    const bouton = categorie.querySelector(".entete-categorie");

    bouton.addEventListener("click", () => {

        // Vérifier si la catégorie est déjà ouverte
        const estOuverte = categorie.classList.contains("active");

        // Fermer toutes les catégories
        categories.forEach((autreCategorie) => {
            autreCategorie.classList.remove("active");

            const autreBouton = autreCategorie.querySelector(".entete-categorie");
            autreBouton.setAttribute("aria-expanded", "false");
        });

        // Ouvrir la catégorie cliquée si elle était fermée
        if (!estOuverte) {
            categorie.classList.add("active");
            bouton.setAttribute("aria-expanded", "true");
        }

    });

});

