// Sélectionne le bouton avec l'ID "button" dans le HTML
let buttonGo = document.getElementById('button');

// Sélectionne l'élément qui affichera les messages (avec l'ID "message")
let message = document.getElementById('message');

// Sélectionne le formulaire (avec l'ID "form")
let form = document.getElementById('form');

// Sélectionne le lien (avec l'ID "link") qui sera affiché quand le jeu est terminé
let link = document.getElementById('link');

// Génère un nombre aléatoire entre 0 et 99 (inclus)
const secretNumber = Math.floor(Math.random() * 100);

// Définit le nombre de tentatives autorisées à 10
let attempts = 10;

// Quand l'utilisateur clique sur le bouton
buttonGo.onclick = function () {

    // Récupère la valeur entrée dans le champ avec l'ID "input"
    const input = document.getElementById('input');

    // Vérifie si le champ n'est pas vide
    if (input.value != "") {

        // Si la valeur saisie est plus petite que le nombre secret
        if (input.value < secretNumber) {
            message.innerText = "Le nombre est plus grand que " + input.value + '';
            message.style.color = "#999"; // Change la couleur du texte en gris
        }

        // Si la valeur saisie est plus grande que le nombre secret
        else if (input.value > secretNumber) {
            message.innerText = "Le nombre est plus petit que " + input.value + '';
            message.style.color = "#999"; // Change la couleur du texte en gris
        }

        // Si l'utilisateur n'a plus de tentatives
        if (attempts == 0) {
            message.innerText = "Vous avez perdu, il fallait trouver " + secretNumber;
            message.style.color = "red"; // Affiche le message en rouge
            form.style.display = "none"; // Cache le formulaire
            link.style.display = "flex"; // Affiche le lien (par exemple "Rejouer" ou "Accueil")
        }

        // Réduit le nombre de tentatives restantes de 1
        attempts--;

        // Si la valeur saisie est égale au nombre secret
        if (input.value == secretNumber) {
            message.textContent = "Bravo vous avez trouvé le nombre qui est " + secretNumber + ' !';
            message.style.color = "green"; // Affiche le message en vert
            form.style.display = "none"; // Cache le formulaire
            link.style.display = "flex"; // Affiche le lien pour continuer ou rejouer
        }
    }

    // Si le champ est vide, on affiche un message d'erreur
    else {
        message.innerText = "Le champ est vide!";
        message.style.color = "red"; // Affiche le message en rouge
    }
}
