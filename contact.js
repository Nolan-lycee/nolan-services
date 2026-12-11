const formulaire = document.querySelector("#formulaire-contact");
const statut = document.querySelector("#statut-formulaire");
const bouton = formulaire.querySelector("button[type='submit']");

formulaire.addEventListener("submit", async function (event) {
    event.preventDefault();

    bouton.disabled = true;
    bouton.textContent = "Envoi en cours...";
    statut.textContent = "";
    statut.className = "";

    const donnees = new FormData(formulaire);
    donnees.append("access_key", "5fb51b96-59c7-41ed-84c0-41c535046fe5");
    donnees.append("subject", "Demande de contact - Nolan Services");
    donnees.append("from_name", "Site Nolan Services");

    try {
        const reponse = await fetch("https://api.web3forms.com/submit", {
            method: "POST",
            body: donnees
        });

                const resultat = await reponse.json();
        console.log("Réponse Web3Forms :", resultat);

        if (resultat.success) {
            statut.textContent = "Merci ! Votre message a bien été envoyé. Je vous réponds rapidement.";
            statut.className = "succes";
            formulaire.reset();
        } else {
            throw new Error(resultat.message || "Échec de l'envoi");
        }
    } catch (erreur) {
        console.error("Erreur :", erreur);
        statut.textContent = "Erreur : " + erreur.message;
        statut.className = "erreur";
    }
    } catch (erreur) {
        statut.textContent = "Une erreur est survenue. Veuillez réessayer ou me contacter directement par e-mail.";
        statut.className = "erreur";
    }

    bouton.disabled = false;
    bouton.textContent = "Envoyer ma demande";
});
