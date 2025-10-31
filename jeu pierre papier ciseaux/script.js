// =====================
// 🎮 Jeu Pierre-Papier-Ciseaux
// =====================

// On récupère les éléments HTML par leur ID
const contenatChoixOrdinateur = document.getElementById("choix-ordinateur");  // zone pour afficher le choix de l’ordinateur
const contenatChoixUtilisateur = document.getElementById("choix-utilisateur"); // zone pour afficher le choix du joueur
const contenatResultat = document.getElementById("resultat");                  // zone pour afficher le résultat

// On sélectionne tous les boutons (pierre, papier, ciseaux)
const choixPossible = document.querySelectorAll("button");

// On initialise les variables nécessaires
let choixUtilisateur;  // contiendra le choix du joueur
let resultat;          // contiendra le message de résultat ("Gagné", "Perdu", etc.)
let choixOrdinateur;   // contiendra le choix de l’ordinateur

// =====================
// 🖱️ Événement : clic sur un des boutons
// =====================
choixPossible.forEach(choixPossible => 
  choixPossible.addEventListener("click", (e) => {

    // Récupère l'ID du bouton cliqué (ex: "pierre", "papier", "ciseaux")
    choixUtilisateur = e.target.id;

    // Affiche l'image correspondant au choix du joueur
    contenatChoixUtilisateur.innerHTML = `<img src="${choixUtilisateur}.png"/>`;

    // Appelle la fonction pour générer le choix aléatoire de l’ordinateur
    genererChoixOrdinateur();

    // Appelle la fonction pour vérifier le résultat (qui gagne ?)
    verification();
  })
);


// =====================
// 🤖 Fonction : générer le choix de l’ordinateur
// =====================
function genererChoixOrdinateur() {

    // Génère un nombre aléatoire entre 1 et 3
    let random = Math.floor(Math.random() * 3) + 1;

    // Associe un nombre à un choix
    if (random === 1) {
        choixOrdinateur = "pierre";
    }
    if (random === 2) {
        choixOrdinateur = "papier";
    }
    if (random === 3) {
        choixOrdinateur = "ciseaux";
    }

    // Affiche l’image correspondant au choix de l’ordinateur
    contenatChoixOrdinateur.innerHTML = `<img src="${choixOrdinateur}.png"/>`;
}


// =====================
// 🧠 Fonction : vérifier qui a gagné
// =====================
function verification() {

    // Cas d'égalité
    if (choixUtilisateur == choixOrdinateur) {
        resultat = "Égalité !";
    }

    // Cas où le joueur perd
    if (choixUtilisateur == "pierre" && choixOrdinateur == "papier") {
        resultat = "Perdu !";
    }
    if (choixUtilisateur == "papier" && choixOrdinateur == "ciseaux") {
        resultat = "Perdu !";
    }
    if (choixUtilisateur == "ciseaux" && choixOrdinateur == "pierre") {
        resultat = "Perdu !";
    }

    // Cas où le joueur gagne
    if (choixUtilisateur == "pierre" && choixOrdinateur == "ciseaux") {
        resultat = "Gagné !";
    }
    if (choixUtilisateur == "ciseaux" && choixOrdinateur == "papier") {
        resultat = "Gagné !";
    }
    if (choixUtilisateur == "papier" && choixOrdinateur == "pierre") {
        resultat = "Gagné !";
    }

    // Affiche le résultat final dans la zone prévue
    contenatResultat.innerHTML = resultat;
}
